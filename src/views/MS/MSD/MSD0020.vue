<template>
  <div>
    <S4ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent 
          :menu_id="menu_id" 
          :grid_title="grid_title"
          :grid_data="gridData"
        />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" @searchExecuted="handleSearchExecuted" />
      </template>
      <template #chartComponent>
        <ChartBarComponent 
          :detail_charts="charts" 
          :menu_id="menu_id" 
          :chart_data="chartData" 
          :disable_auto_search="true" 
        />
      </template>
      <template #gridComponent>
          <!-- 테이블 영역 -->
          <section class="section-wrap">
            <SumGridComponent 
              :grid_columns="grid_columns"
              :grid_id="grid_id"
              :grid_data="gridData"
              :grid_title="grid_title"
              :grid_size="grid_size"
              :grid_pk="grid_pk"
              :grid_defval="grid_defval"
              :menu_id="menu_id"
              :disable_auto_search="true"
              :show_sum_row="false"
              :disable_sort="true"
            />
          </section>
      </template>
    </S4ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import S4ViewComponent from '@/components/S4ViewComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import ChartBarComponent from '@/components/ChartBarComponent.vue';
import SumGridComponent from '@/components/SumGridComponent.vue';

export default {
  components: {
    ButtonComponent,
    S4ViewComponent,
    SearchComponent,
    ChartBarComponent,
    SumGridComponent
  },
  mounted() {
    this.setComm();
    // 컴포넌트 마운트 후 데이터 가져오기
    this.$nextTick(() => {
      this.fetchData();
    });
  },
  data() {
    return {
      viewNm: '검사현황',
      menu_id: 'MSD0020',
      // 데이터 공유를 위한 속성들
      chartData: null,
      gridData: null,
      s_array: [
        { name: '프로젝트', type: 'text', column: 'PROJECT', defval: '' },
        { name: '검사유형', type: 'list', column: 'PRSEC_TY', options: [], all_at: 'Y' },
        { name: '공정', type: 'text', column: 'PROCESS', defval: '' },
      ],
      charts: [
        [
          {
            sn: 1,
            ver: 'wp100',
            chart_id: 'chartContainer',
            chart_title: '검사현황',
            chart_height: 400,
            chart_type: 'column',
            // chart_url을 명시적으로 null로 설정하여 독립적인 데이터 요청 방지
            chart_url: null
          }
        ]
      ],
      // SumGridComponent props
      grid_id: 'table1of1',
      grid_title: '검사 현황',
      grid_size: { width: '100%' },
      grid_pk: ['PRJCT_NO', 'PROCS_NO'],
      grid_defval: {},
      grid_columns: [
        { title: '프로젝트', field: 'PRJCT_NO', hozAlign: "center", width: '120', frozen: true },
        { title: '프로젝트명', field: 'PRJCT_NM', hozAlign: "left", width: '150', frozen: true },
        { title: '검사유형', field: 'PRSEC_TY_NM', hozAlign: "center", width: '120' },
        { title: '공정번호', field: 'PROCS_NO', hozAlign: "center", width: '100' },
        { title: '공정명', field: 'PROCS_NM', hozAlign: "left", width: '150' },
        { 
          title: '검사총건수', 
          field: 'PRSEC_QY', 
          hozAlign: "right", 
          width: '120',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '합격건수', 
          field: 'PASS_CNT', 
          hozAlign: "right", 
          width: '120',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '불합격건수', 
          field: 'FAIL_CNT', 
          hozAlign: "right", 
          width: '120',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { title: '합격률(%)', field: 'PASS_RATE', hozAlign: "right", width: '120' },
        { title: '비고', field: 'RM', hozAlign: "left", width: '200' }
      ]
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
      const endpoint = '/collect/MS/MSD0020';
      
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
            case 'Q': // 조회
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
     * 공통 코드 설정 (검사유형 옵션 설정)
     */
    async setComm() {
      // 검사유형 옵션을 수동으로 설정
      const prsecTyOptions = [
        { value: '', label: '전체' },
        { value: 'P', label: '입고검사' },
        { value: 'TP3', label: '공정검사' },
        { value: 'RQI', label: '완제품검사' },
        { value: '출하검사', label: 'TE' }
      ];
      
      // s_array에서 검사유형 항목을 찾아 옵션 설정
      const prsecTyItem = this.s_array.find(item => item.column === 'PRSEC_TY');
      if (prsecTyItem) {
        prsecTyItem.options = prsecTyOptions;
      }
      
      // store에 설정 (다른 컴포넌트와의 호환성을 위해)
      this.$store.commit("setFM", { PRSEC_TY: prsecTyOptions });
    },

    /**
     * 검색 실행 시 호출되는 이벤트 핸들러
     * SearchComponent에서 검색이 실행될 때마다 데이터를 새로 가져옵니다.
     */
    handleSearchExecuted() {
      this.fetchData();
    },

    /**
     * 차트용 데이터 가공 - 프로젝트별로 집계
     */
    processChartData(data) {
      if (!data || data.length === 0) {
        return [];
      }

      // 프로젝트별로 그룹화하여 집계
      const projectGroups = {};
      
      data.forEach(item => {
        const project = item.PRJCT_NO;
        if (!projectGroups[project]) {
          projectGroups[project] = {
            PRJCT_NO: project,
            PRSEC_QY: 0,
            PASS_CNT: 0,
            FAIL_CNT: 0
          };
        }
        
        projectGroups[project].PRSEC_QY += parseInt(item.PRSEC_QY || 0);
        projectGroups[project].PASS_CNT += parseInt(item.PASS_CNT || 0);
        projectGroups[project].FAIL_CNT += parseInt(item.FAIL_CNT || 0);
      });

      // 객체를 배열로 변환
      const chartData = Object.values(projectGroups);
      
      return chartData;
    },

    /**
     * 차트 컴포넌트용 데이터 변환 - 군집 막대 차트용
     */
    processChartDataForDisplay(data) {
      if (!data || data.length === 0) {
        return [];
      }

      // 실제 데이터에서 존재하는 프로젝트만 추출
      const projectsSet = new Set(data.map(item => item.PRJCT_NO));
      const projects = Array.from(projectsSet).sort(); // 정렬하여 일관성 유지
      
      // 실제 데이터에서 존재하는 공정만 추출
      const processesSet = new Set(data.map(item => item.PROCS_NM));
      const processes = Array.from(processesSet).sort(); // 정렬하여 일관성 유지
      
      const chartData = [];

      // 각 공정별로 시리즈 생성 (군집 막대 차트용)
      processes.forEach((processName) => {
        const processData = {
          name: processName,
          values: [],
          keys: projects // X축 라벨로 사용할 프로젝트명
        };

        // 각 프로젝트별로 해당 공정의 합격률 수집
        projects.forEach(project => {
          const projectProcessData = data.find(item => 
            item.PRJCT_NO === project && item.PROCS_NM === processName
          );
          
          if (projectProcessData) {
            const passRate = projectProcessData.PASS_RATE || 0;
            const passRateNum = parseInt(passRate) || 0;
            processData.values.push(passRateNum);
          } else {
            processData.values.push(0);
          }
        });

        chartData.push(processData);
      });

      // ChartBarComponent에서 자동으로 Max값을 계산하여 꺾은선으로 표시
      return chartData;
    },

    /**
     * 서버에서 데이터를 한 번만 가져와서 차트와 그리드에 공유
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
        
        // TYPE 파라미터 추가
        searchParams.TYPE = 'Q';
        
        // 서버 요청
        const response = await this.$http.get(this.dataUrl, { params: searchParams });
        
        // 응답 데이터 구조 확인
        if (response.data && response.data.body && Array.isArray(response.data.body)) {
          const responseData = response.data.body;
          
          // 차트용 데이터 변환 - 군집 막대 차트용
          const processedChartData = this.processChartDataForDisplay(responseData);
          this.chartData = processedChartData;
          
          // 그리드용 데이터 설정
          this.$nextTick(() => {
            this.gridData = responseData;
          });
        } else {
          this.chartData = [];
          this.gridData = [];
        }
      } catch (error) {
        this.chartData = [];
        this.gridData = [];
        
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
     * 인쇄 기능 처리
     * 브라우저 기본 인쇄 기능을 사용하여 안전하게 인쇄합니다.
     */
    handlePrint() {
      // 사용자에게 안내 메시지 표시
      const confirmPrint = confirm(
        '인쇄 미리보기에서 다음 사항을 확인해 주세요:\n\n' +
        '1. 용지 방향: 가로(Landscape) 선택\n' +
        '2. 용지 크기: A4 선택\n' +
        '3. 여백: 표준 또는 최소\n' +
        '4. 배경 그래픽 인쇄: 켜기\n\n' +
        '인쇄를 계속하시겠습니까?'
      );
      
      if (!confirmPrint) {
        return;
      }
      
      try {
        // 최소한의 인쇄 스타일만 적용
        const printCSS = `
          @media print {
            @page { 
              size: A4 landscape; 
              margin: 1cm; 
            }
            
            /* 인쇄 시 숨길 요소 */
            .btn, button, input[type="button"], input[type="submit"],
            .pagebutton-box, .search-area, .print-hide {
              display: none !important;
            }
            
            /* 기본 스타일 */
            body { 
              font-size: 12px !important; 
              color: black !important;
              background: white !important;
            }
            
            /* 차트 및 테이블 */
            canvas, table {
              max-width: 100% !important;
              page-break-inside: avoid;
            }
            
            table {
              border-collapse: collapse !important;
              font-size: 10px !important;
            }
            
            th, td {
              border: 1px solid #333 !important;
              padding: 3px !important;
            }
          }
        `;
        
        // 기존 인쇄 스타일 제거
        const existingStyle = document.getElementById('print-style');
        if (existingStyle) {
          existingStyle.remove();
        }
        
        // 새 스타일 추가
        const style = document.createElement('style');
        style.id = 'print-style';
        style.textContent = printCSS;
        document.head.appendChild(style);
        
        // 인쇄 실행
        setTimeout(() => {
          // 브라우저 호환성 확인
          if (typeof window.print === 'function') {
            window.print();
          } else {
            // 인쇄 기능을 지원하지 않는 경우
            alert('이 브라우저는 자동 인쇄를 지원하지 않습니다.\n\n키보드 단축키 Ctrl+P (또는 Cmd+P)를 사용하여 인쇄해 주세요.');
          }
          
          // 인쇄 완료 후 스타일 제거
          setTimeout(() => {
            const styleToRemove = document.getElementById('print-style');
            if (styleToRemove) {
              styleToRemove.remove();
            }
          }, 1000);
        }, 200);
        
      } catch (error) {
        alert('인쇄 처리 중 오류가 발생했습니다.\n\n다음 방법을 시도해 주세요:\n1. 키보드 Ctrl+P (또는 Cmd+P) 사용\n2. 브라우저 메뉴에서 "인쇄" 선택\n3. 인쇄 미리보기에서 용지 방향을 "가로"로 설정');
      }
    },

    /**
     * 엑셀 다운로드 기능 처리
     * 현재 그리드 데이터를 엑셀 파일로 다운로드합니다.
     */
    handleExcel() {
      try {
        if (!this.gridData || this.gridData.length === 0) {
          alert('다운로드할 데이터가 없습니다.');
          return;
        }
        
        // CSV 형태로 데이터 변환
        const headers = this.grid_columns.map(col => col.title).join(',');
        const csvData = this.gridData.map(row => {
          return this.grid_columns.map(col => {
            const value = row[col.field] || '';
            // CSV에서 콤마가 포함된 값은 따옴표로 감싸기
            return typeof value === 'string' && value.includes(',') 
              ? `"${value}"` 
              : value;
          }).join(',');
        });
        
        const csvContent = [headers, ...csvData].join('\n');
        
        // BOM 추가 (한글 깨짐 방지)
        const bom = '\uFEFF';
        const blob = new Blob([bom + csvContent], { 
          type: 'text/csv;charset=utf-8;' 
        });
        
        // 파일 다운로드
        const link = document.createElement('a');
        const url = URL.createObjectURL(blob);
        link.setAttribute('href', url);
        
        // 파일명 생성 (현재 날짜 포함)
        const now = new Date();
        const dateStr = now.getFullYear() + 
          String(now.getMonth() + 1).padStart(2, '0') + 
          String(now.getDate()).padStart(2, '0');
        link.setAttribute('download', `${this.viewNm}_${dateStr}.csv`);
        
        link.style.visibility = 'hidden';
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
      } catch (error) {
        alert('엑셀 다운로드 중 오류가 발생했습니다.');
      }
    },

    /**
     * 숫자 형식 변환 함수
     * 천단위 콤마 추가 및 빈 값 처리
     */
    numberFormatter(value) {
      // null, undefined, 빈 문자열 처리
      if (value === null || value === undefined || value === '') {
        return '';
      }
      
      // 이미 문자열이고 "합계"인 경우 그대로 반환
      if (value === '합계') {
        return value;
      }
      
      // 숫자로 변환 시도
      const numValue = parseFloat(value);
      
      // 숫자가 아닌 경우 원본 값 반환
      if (isNaN(numValue)) {
        return value;
      }
      
      // 0인 경우 0으로 표시
      if (numValue === 0) {
        return '0';
      }
      
      // 천단위 콤마 적용
      return numValue.toLocaleString('ko-KR');
    }
  }
};
</script> 