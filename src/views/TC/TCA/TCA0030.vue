<template>
  <div>
    <S4ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" @searchExecuted="handleSearchExecuted" />
      </template>
      <template #chartComponent>
        <ChartStackedColumnComponent 
          ref="chartComponent"
          :chartData="chartData"
          chartId="processChart"
          :chartHeight="400"
          chartTitle="공정별 가동률 분석"
          :showLegend="true"
          :showAnimation="true"
          @chart-ready="handleChartReady"
        />
      </template>
      <template #gridComponent>
        <!-- 빈 그리드 영역 -->
        <section class="section-wrap">
          <div class="empty-grid">
            <!-- 빈 상태 -->
          </div>
        </section>
      </template>
    </S4ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import S4ViewComponent from '@/components/S4ViewComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import ChartStackedColumnComponent from '@/components/ChartStackedColumnComponent.vue';

export default {
  components: {
    ButtonComponent,
    S4ViewComponent,
    SearchComponent,
    ChartStackedColumnComponent
  },
  mounted() {
    console.log('=== TCA0030 mounted ===');
    // 컴포넌트 마운트 후 데이터 가져오기
    this.$nextTick(() => {
      this.fetchData();
    });
  },
  data() {
    return {
      viewNm: '품질추적 및 분석',
      menu_id: 'TCA0030',
      s_array: [
        { name: '조회년월', type: 'month', column: 'MONTH', defval: 'Y' },
        { name: '제품명', type: 'text', column: 'PRODUCT' },
      ],
      chartInstance: null,
      chartData: []
    };
  },

  computed: {
    /**
     * API 요청 URL을 동적으로 생성
     * store의 Hostname과 포트를 조합하여 올바른 URL 구성
     */
    dataUrl() {
      const hostname = this.$store.state.Hostname;
      const port = '6900';
      const endpoint = '/collect/TC/TCA0030';
      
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
          console.log('BC 상태 변화 감지:', newValue);
          
          switch (newValue.TYPE) {
            case 'P': // 인쇄
              this.handlePrint();
              break;
            case 'E': // 엑셀 다운로드
              this.handleExcel();
              break;
            default:
              console.log('처리되지 않은 BC 타입:', newValue.TYPE);
          }
        }
      },
      deep: true,
      immediate: false
    }
  },

  methods: {
    /**
     * 차트 준비 완료 시 호출되는 이벤트 핸들러
     */
    handleChartReady(chartInstance) {
      console.log('차트 준비 완료:', chartInstance);
      this.chartInstance = chartInstance;
    },

    /**
     * 서버에서 데이터를 가져와서 차트에 설정
     */
    async fetchData() {
      try {
        // 검색 조건을 store에서 가져오기
        let searchParams = this.$store.state.searchData[this.menu_id] || {};
        
        // 검색 조건이 없거나 MONTH가 없는 경우 기본값 설정
        if (!searchParams.MONTH) {
          const currentDate = new Date();
          const currentMonth = currentDate.getFullYear() + '-' + String(currentDate.getMonth() + 1).padStart(2, '0');
          searchParams.MONTH = currentMonth;
          console.log('기본 MONTH 설정:', currentMonth);
        }
        
        // 빈 문자열이나 null 값 제거
        Object.keys(searchParams).forEach(key => {
          if (searchParams[key] === '' || searchParams[key] === null || searchParams[key] === undefined) {
            delete searchParams[key];
          }
        });
        
        // TYPE 파라미터 추가
        searchParams.TYPE = 'Q';
        
        console.log('TCA0030 요청 파라미터:', searchParams);
        
        // 서버 요청
        const response = await this.$http.get(this.dataUrl, { params: searchParams });
        
        console.log('TCA0030 응답 데이터:', response.data);
        
        // 응답 데이터 구조 확인
        if (response.data && response.data.body && Array.isArray(response.data.body)) {
          const responseData = response.data.body;
          
          // ChartStackedColumnComponent 형식에 맞게 데이터 변환
          this.chartData = responseData.map(item => ({
            process: item.process_name,
            normal: item.normal_rate,
            planned: item.planned_rate,
            unplanned: item.unplanned_rate
          }));
          
          console.log('변환된 차트 데이터:', this.chartData);
        } else {
          console.warn('응답 데이터가 없습니다.');
          this.chartData = [];
        }
      } catch (error) {
        console.error('TCA0030 데이터 가져오기 실패:', error);
        this.chartData = [];
        
        // 에러 처리 - 사용자에게 알림
        if (this.$store.state.showErrorAlert) {
          this.$store.commit('showAlert', {
            type: 'error',
            message: '데이터를 불러오는 중 오류가 발생했습니다.'
          });
        }
      }
    },

    /**
     * 검색 실행 시 호출되는 이벤트 핸들러
     * SearchComponent에서 검색이 실행될 때마다 호출됩니다.
     */
    handleSearchExecuted() {
      console.log('검색 실행됨 - 데이터 가져오기 시작');
      this.fetchData();
    },

    /**
     * 인쇄 처리
     */
    handlePrint() {
      console.log('인쇄 기능 실행');
      if (this.chartInstance) {
        this.chartInstance.print();
      }
    },

    /**
     * 엑셀 다운로드 처리
     */
    handleExcel() {
      console.log('엑셀 다운로드 기능 실행');
      // ChartStackedColumnComponent의 exportChartData 메서드 호출
      this.$refs.chartComponent.exportChartData();
    }
  }
};
</script>

<style scoped>
.section-wrap {
  margin-top: 20px;
}

.empty-grid {
  min-height: 100px;
  background: #f8f9fa;
  border-radius: 4px;
  border: 1px solid #e9ecef;
}
</style> 