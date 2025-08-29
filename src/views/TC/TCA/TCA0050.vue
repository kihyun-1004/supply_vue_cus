<template>
  <div>
    <S5ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" @searchExecuted="handleSearchExecuted" />
      </template>
      <template #chartComponent>
        <ChartStackedColumnComponent 
          ref="chartComponent1"
          :chartData="chartData1"
          chartId="processChart1"
          :chartHeight="400"
          chartTitle="공정별 가동률 분석"
          :showLegend="true"
          :showAnimation="true"
          @chart-ready="handleChart1Ready"
        />
      </template>
      <template #chartComponent2>
        <div class="chart-timeline-wrap timeline-with-summary">
          <ChartTimelineComponent 
            :detail_charts="charts2" 
            :menu_id="menu_id" 
            :chart_data="chartData2" 
            :disable_auto_search="true" 
          />
          <div v-if="chartData2 && chartData2.length > 0" class="timeline-summary-list">
            <div v-for="(row, idx) in chartData2" :key="idx" class="timeline-summary-row">
              <span class="rate-operate">가동: {{ calcRate(row.OPERATION_TIME_MIN, row) }}%</span>
              <span class="rate-stop">비가동: {{ calcRate((row.PLANNED_STOP_TIME_MIN + row.STOP_TIME_MIN + row.ETC_TIME_MIN), row) }}%</span>
            </div>
          </div>
        </div>
      </template>
    </S5ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import S5ViewComponent from '@/components/S5ViewComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import ChartStackedColumnComponent from '@/components/ChartStackedColumnComponent.vue';
import ChartTimelineComponent from '@/components/ChartTimelineComponent.vue';

export default {
  components: {
    ButtonComponent,
    S5ViewComponent,
    SearchComponent,
    ChartStackedColumnComponent,
    ChartTimelineComponent
  },
  mounted() {
    // 컴포넌트 마운트 후 데이터 가져오기
    this.$nextTick(() => {
      this.fetchData();
    });
  },
  data() {
    return {
      viewNm: '설비 가동/비가동 현황',
      menu_id: 'TCA0050',
      // 데이터 공유를 위한 속성들
      chartData1: null,
      chartData2: null,
      s_array: [
        { name: '조회일자', type: 'date', fromto_at: true, column: ['DATE_FROM','DATE_TO'], defval: [], difdt: 7 },
      ],
      chartInstance1: null,
      // 하단 차트 설정 (TimelineChartComponent 기준)
      charts2: [
        [
          {
            sn: 1,
            ver: 'wp100',
            chart_id: 'chartContainer2',
            chart_title: '일별 가동 현황',
            chart_height: 400,
            chart_url: null
          }
        ]
      ]
    };
  },
  created() {
    // 화면 로드시 조회일자 초기값 세팅 (시작: 7일 전, 종료: 오늘)
    const today = new Date();
    const start = new Date();
    start.setDate(today.getDate() - 7);
    const format = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    this.s_array[0].defval = [format(start), format(today)];
  },
  computed: {
    /**
     * API 요청 URL을 동적으로 생성
     * store의 Hostname과 포트를 조합하여 올바른 URL 구성
     */
    dataUrl() {
      const hostname = this.$store.state.Hostname;
      const port = '6900';
      const endpoint = '/collect/TC/TCA0050';
      
      // hostname이 이미 프로토콜을 포함하고 있는지 확인
      if (hostname.startsWith('http://') || hostname.startsWith('https://')) {
        return `${hostname}:${port}${endpoint}`;
      } else {
        return `http://${hostname}:${port}${endpoint}`;
      }
    }
  },

  watch: {
    /**
     * BC(Button Control) 상태 변화를 감지하여 버튼 액션 처리
     * ButtonComponent에서 발생한 이벤트를 처리합니다.
     */
    '$store.state.BC': {
      handler(newValue) {
        if (newValue && newValue.TYPE) {
          switch (newValue.TYPE) {
            case 'Q': // 조회회
              this.handleSearchExecuted();
              break;
            case 'P': // 인쇄
              this.handlePrint();
              break;
            case 'E': // 엑셀 다운로드
              this.handleExcel();
              break;
          }
        }
      },
      deep: true,
      immediate: false
    }
  },

  methods: {
    /**
     * 검색 실행 시 호출되는 이벤트 핸들러
     * SearchComponent에서 검색이 실행될 때마다 데이터를 새로 가져옵니다.
     */
    handleSearchExecuted() {
      this.fetchData();
    },

    /**
     * Chart1 준비 완료 시 호출되는 이벤트 핸들러
     */
    handleChart1Ready(chartInstance) {
      console.log('Chart1 준비 완료:', chartInstance);
      this.chartInstance1 = chartInstance;
    },

    /**
     * 상단 차트용 데이터 가공 (ChartStackedColumnComponent 기준)
     * 공정별 가동률 데이터
     */
    processChart1Data(data) {
      if (!data || data.length === 0) return [];

      // ChartStackedColumnComponent 형식에 맞게 데이터 변환
      return data.map(item => ({
        process: item.process_name,
        normal: item.normal_rate,
        planned: item.planned_rate,
        unplanned: item.unplanned_rate
      }));
    },

    /**
     * 하단 차트용 데이터 가공 (TimelineChartComponent 기준)
     * 일별 가동 현황 타임라인 차트 데이터
     */
    processChart2Data(data) {
      if (!data || data.length === 0) {
        return [];
      }

      // 날짜별로 정렬하여 시계열 데이터 구성
      const sortedData = data.sort((a, b) => new Date(a.OPERATION_DATE) - new Date(b.OPERATION_DATE));
      
      // TimelineChartComponent 형식에 맞는 데이터 구조로 변환
      const chartData = sortedData.map(dateData => {
        const dateLabel = dateData.OPERATION_DATE_LABEL;
        
        // 각 날짜별 시간 데이터 (분 단위)
        const operationTime = parseInt(dateData.OPERATION_TIME_MIN || 0);
        const plannedStopTime = parseInt(dateData.PLANNED_STOP_TIME_MIN || 0);
        const unplannedStopTime = parseInt(dateData.STOP_TIME_MIN || 0) + parseInt(dateData.ETC_TIME_MIN || 0);
        
        // 원본 데이터에 date 필드 추가하여 반환
        return {
          ...dateData,
          date: dateLabel,
          OPERATION_TIME_MIN: operationTime,
          PLANNED_STOP_TIME_MIN: plannedStopTime,
          STOP_TIME_MIN: unplannedStopTime - parseInt(dateData.ETC_TIME_MIN || 0),
          ETC_TIME_MIN: parseInt(dateData.ETC_TIME_MIN || 0)
        };
      });
      
      console.log('Chart2 processed timeline data:', chartData);
      
      return chartData;
    },

    /**
     * 서버에서 데이터를 한 번만 가져와서 두 차트에 공유
     * 중복 요청을 방지하여 성능을 개선합니다.
     */
    async fetchData() {
      try {
        // 검색 조건을 store에서 가져오기
        let searchParams = this.$store.state.searchData[this.menu_id] || {};
        
        // 빈 문자열이나 null 값 제거
        Object.keys(searchParams).forEach(key => {
          if (searchParams[key] === '' || searchParams[key] === null || searchParams[key] === undefined) {
            delete searchParams[key];
          }
        });
        
        // 조회일자 조건 제거 (화면에는 보이지만, 실제 조회에는 사용하지 않음)
        delete searchParams.DATE_FROM;
        delete searchParams.DATE_TO;
        
        // TYPE 파라미터 추가
        searchParams.TYPE = 'Q';
        
        console.log('TCA0050 요청 파라미터:', searchParams);
        
        // 서버 요청
        const response = await this.$http.get(this.dataUrl, { params: searchParams });
        
        console.log('TCA0050 응답 데이터:', response.data);
        
        // 응답 데이터 구조 확인
        if (response.data && response.data.body) {
          const responseBody = response.data.body;
          
          // Chart1 데이터 처리
          if (responseBody.chart1 && Array.isArray(responseBody.chart1)) {
            const processedChart1Data = this.processChart1Data(responseBody.chart1);
            this.chartData1 = processedChart1Data;
          } else {
            this.chartData1 = [];
          }
          
          // Chart2 데이터 처리
          if (responseBody.chart2 && Array.isArray(responseBody.chart2)) {
            const processedChart2Data = this.processChart2Data(responseBody.chart2);
            this.chartData2 = processedChart2Data;
          } else {
            this.chartData2 = [];
          }
          
        } else {
          this.chartData1 = [];
          this.chartData2 = [];
        }
      } catch (error) {
        console.error('TCA0050 데이터 가져오기 실패:', error);
        this.chartData1 = [];
        this.chartData2 = [];
        
        // 에러 처리 - 사용자에게 알림
        if (this.$store.state.showErrorAlert) {
          this.$store.commit('showAlert', {
            type: 'error',
            message: '데이터를 불러오는 중 오류가 발생했습니다.'
          });
        }
      }
      console.log("this.chartData1 : ", this.chartData1);
    },

    /**
     * 인쇄 기능 처리
     */
    handlePrint() {
      const confirmPrint = confirm(
        '인쇄 미리보기에서 다음 사항을 확인해 주세요:\n\n' +
        '1. 용지 방향: 가로(Landscape) 선택\n' +
        '2. 용지 크기: A4 선택\n' +
        '3. 여백: 표준 또는 최소\n' +
        '4. 배경 그래픽 인쇄: 켜기\n\n' +
        '인쇄를 계속하시겠습니까?'
      );
      
      if (confirmPrint) {
        window.print();
      }
    },

    /**
     * 엑셀 다운로드 기능 처리
     */
    handleExcel() {
      alert('엑셀 다운로드 기능이 준비 중입니다.');
    },

    calcRate(time, row) {
      // 전체 시간(분) 기준 비율 계산 (가동+비가동=1440분 기준)
      const total =
        (parseInt(row.OPERATION_TIME_MIN || 0) +
          parseInt(row.PLANNED_STOP_TIME_MIN || 0) +
          parseInt(row.STOP_TIME_MIN || 0) +
          parseInt(row.ETC_TIME_MIN || 0)) || 1;
      return ((time / total) * 100).toFixed(1);
    }
  }
};
</script>

<style scoped>
.chart-summary-row-wrap { display: none; }
.timeline-with-summary {
  position: relative;
  display: flex;
  flex-direction: row;
  align-items: stretch;
}
.chart-timeline-wrap {
  flex: 1 1 0%;
  min-width: 480px;
  position: relative;
}
.timeline-summary-list {
  position: absolute;
  top: 0;
  right: 30px;
  height: 100%;
  width: 180px;
  background: transparent;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  pointer-events: none;
  z-index: 2;
  padding-top: 65px;
}
.timeline-summary-row {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  font-size: 13px;
  margin-bottom: 0;
  background: transparent;
  border-radius: 4px;
  padding: 0 6px 0 8px;
  height: 40px;
  pointer-events: auto;
}
.rate-operate {
  color: #2196f3;
  font-weight: 500;
}
.rate-stop {
  color: #f44336;
  font-weight: 500;
  margin-left: 12px;
}
</style>
