<template>
  <div>
    <S4ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_url="dataUrl" :grid_data="gridData" :grid_columns="grid_columns" :grid_title="grid_title"
                         :search_data="$store.state.searchData[menu_id]"/>
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" @searchExecuted="handleSearchExecuted" />
      </template>
      <template #chartComponent>
        <ChartCombiComponent 
          :chartData="chartData" 
          :chartId="'chartCombiContainer'"
          :chartHeight="400"
          :chartTitle="'MTBF/MTTR 월별 현황'"
          :showLegend="true"
          :showAnimation="true"
          :legendLabels="['수리시간', '고장건수', 'MTTR']"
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
              :layout="'fitColumns'"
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
import ChartCombiComponent from '@/components/ChartCombiComponent.vue';
import SumGridComponent from '@/components/SumGridComponent.vue';

export default {
  components: {
    ButtonComponent,
    S4ViewComponent,
    SearchComponent,
    ChartCombiComponent,
    SumGridComponent
  },
  mounted() {
    // 컴포넌트 마운트 후 데이터 가져오기
    this.$nextTick(() => {
      this.fetchData();
    });
  },
  data() {
    return {
      viewNm: 'MTBF/MTTR 현황',
      menu_id: 'MSE0040',
      // 데이터 공유를 위한 속성들
      chartData: null,
      gridData: null,
      s_array: [
        { name: '조회년도', type: 'text', column: 'SEARCH_YEAR', defval: new Date().getFullYear().toString() },
      ],
      // SumGridComponent props
      grid_id: 'table1of1',
      grid_title: 'MTBF/MTTR 현황',
      grid_size: { width: '100%' },
      grid_pk: ['장비명', '구분'],
      grid_defval: {},
      grid_columns: [
        { title: '장비명', field: '장비명', hozAlign: "center", width: '120', frozen: true },
        { title: '구분', field: '구분', hozAlign: "center", width: '100', frozen: true },
        { 
          title: '1월', 
          field: '1월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '2월', 
          field: '2월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '3월', 
          field: '3월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '4월', 
          field: '4월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '5월', 
          field: '5월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '6월', 
          field: '6월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '7월', 
          field: '7월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '8월', 
          field: '8월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '9월', 
          field: '9월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '10월', 
          field: '10월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '11월', 
          field: '11월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { 
          title: '12월', 
          field: '12월', 
          hozAlign: "right", 
          width: '80',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        },
        { title: '비고', field: '비고', hozAlign: "left", width: '100' }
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
      const endpoint = '/collect/MS/MSE0040';
      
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
     * 검색 실행 시 호출되는 이벤트 핸들러
     * SearchComponent에서 검색이 실행될 때마다 데이터를 새로 가져옵니다.
     */
    handleSearchExecuted() {
      this.fetchData();
    },

    /**
     * 차트용 데이터 가공 - 합계 행만 사용하여 월별 콤보 차트용 데이터 생성
     * 수리시간(막대), 고장건수(라인), MTTR(라인2) 표시
     */
    processChartDataForDisplay(data) {
      if (!data || data.length === 0) {
        return [];
      }

      // 합계 행만 필터링
      const summaryData = data.filter(item => item['장비명'] === '합계');
      
      if (summaryData.length === 0) {
        return [];
      }

      // 각 구분별 데이터를 객체로 정리
      const dataByCategory = {};
      summaryData.forEach(item => {
        dataByCategory[item['구분']] = item;
      });

      const chartData = [];
      const months = ['1월', '2월', '3월', '4월', '5월', '6월', '7월', '8월', '9월', '10월', '11월', '12월'];

      // 각 월별로 차트 데이터 생성
      months.forEach(month => {
        const repairTime = dataByCategory['수리시간'] ? parseFloat(dataByCategory['수리시간'][month] || 0) : 0;
        const failureCount = dataByCategory['고장건수'] ? parseFloat(dataByCategory['고장건수'][month] || 0) : 0;
        const mttr = dataByCategory['MTTR'] ? parseFloat(dataByCategory['MTTR'][month] || 0) : 0;

        chartData.push({
          label: month,
          columnValue: repairTime / 1000, // 수리시간을 천 단위로 나누어 표시 (막대차트, 좌측 Y축)
          lineValue: failureCount, // 고장건수 (라인차트, 좌측 Y축)
          line2Value: mttr / 1000 // MTTR을 천 단위로 나누어 표시 (라인차트, 우측 Y축)
        });
      });

      return chartData;
    },

    /**
     * 그리드용 데이터 가공 - 같은 장비명의 경우 첫 번째만 표시
     */
    processGridData(data) {
      if (!data || data.length === 0) return [];
      
      let lastEquipmentName = '';
      return data.map(item => {
        const processedItem = { ...item };
        
        // 같은 장비명이면 빈 문자열로 설정 (첫 번째만 표시)
        if (processedItem['장비명'] === lastEquipmentName) {
          processedItem['장비명'] = '';
        } else {
          lastEquipmentName = processedItem['장비명'];
        }
        
        return processedItem;
      });
    },

    /**
     * 서버에서 데이터를 한 번만 가져와서 차트와 그리드에 공유
     * SP_MSE0040 프로시저를 호출하여 데이터를 가져옵니다.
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
        
        // 기본 조회년도 설정
        if (!searchParams.SEARCH_YEAR) {
          searchParams.SEARCH_YEAR = new Date().getFullYear().toString();
        }
        
        // TYPE 파라미터 추가
        searchParams.TYPE = 'Q';
        
        // 서버 요청
        const response = await this.$http.get(this.dataUrl, { params: searchParams });
        
        // 응답 데이터 구조 확인
        if (response.data && response.data.body && Array.isArray(response.data.body)) {
          const responseData = response.data.body;
          
          // 차트용 데이터 변환 - 합계 행만 사용
          const processedChartData = this.processChartDataForDisplay(responseData);
          this.chartData = processedChartData;
          
          // 그리드용 데이터 - 같은 장비명의 경우 첫 번째만 표시
          const processedGridData = this.processGridData(responseData);
          this.$nextTick(() => {
            this.gridData = processedGridData;
          });
        } else {
          this.chartData = [];
          this.gridData = [];
        }
      } catch (error) {
        console.error('데이터 조회 오류:', error);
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

<style scoped>
.section-wrap {
  margin-top: 20px;
}

/* 셀 병합 효과를 위한 스타일 */
:deep(.tabulator-table .tabulator-row) {
  border-bottom: 1px solid #ddd;
}

/* 장비명 컬럼에 특별한 스타일 적용 */
:deep(.tabulator-table .tabulator-cell[tabulator-field="장비명"]) {
  font-weight: bold;
  background-color: #f8f9fa;
  border-right: 2px solid #dee2e6;
  position: relative;
}

/* 빈 장비명 셀의 상단 테두리 제거 (병합 효과) */
:deep(.tabulator-table .tabulator-cell[tabulator-field="장비명"]:empty) {
  border-top: none;
}

/* 빈 장비명 셀 위에 선을 그어서 병합된 것처럼 보이게 함 */
:deep(.tabulator-table .tabulator-cell[tabulator-field="장비명"]:empty::before) {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 0;
  border-top: 1px solid #f8f9fa;
  z-index: 1;
}

/* 구분 컬럼에도 특별한 스타일 적용 */
:deep(.tabulator-table .tabulator-cell[tabulator-field="구분"]) {
  font-weight: bold;
  background-color: #f8f9fa;
  border-right: 2px solid #dee2e6;
}

/* 합계 행에 특별한 스타일 적용 */
:deep(.tabulator-table .tabulator-row .tabulator-cell[tabulator-field="장비명"]) {
  vertical-align: middle;
  font-size: 13px;
  color: #495057;
}

/* 합계 행 강조 스타일 */
:deep(.tabulator-table .tabulator-row:has(.tabulator-cell[tabulator-field="장비명"]:contains("합계"))) {
  background-color: #e3f2fd;
  font-weight: bold;
}

/* 테이블 전체 스타일 개선 */
:deep(.tabulator-table) {
  border: 1px solid #dee2e6;
  border-radius: 4px;
  font-size: 12px;
}

/* 헤더 스타일 개선 */
:deep(.tabulator-table .tabulator-header) {
  background-color: #e9ecef;
  border-bottom: 2px solid #dee2e6;
  font-weight: bold;
}

/* 월별 컬럼 스타일 */
:deep(.tabulator-table .tabulator-cell[tabulator-field$="월"]) {
  text-align: right;
  padding: 4px 8px;
}

/* 숫자 컬럼 하이라이트 */
:deep(.tabulator-table .tabulator-cell[tabulator-field$="월"]:hover) {
  background-color: #fff3cd;
}

/* 구분별 행 색상 구분 */
:deep(.tabulator-table .tabulator-row .tabulator-cell[tabulator-field="구분"]:contains("총가동시간")) {
  background-color: #e8f5e8;
}

:deep(.tabulator-table .tabulator-row .tabulator-cell[tabulator-field="구분"]:contains("수리시간")) {
  background-color: #fff3e0;
}

:deep(.tabulator-table .tabulator-row .tabulator-cell[tabulator-field="구분"]:contains("고장건수")) {
  background-color: #ffebee;
}

:deep(.tabulator-table .tabulator-row .tabulator-cell[tabulator-field="구분"]:contains("MTBF")) {
  background-color: #f3e5f5;
}

:deep(.tabulator-table .tabulator-row .tabulator-cell[tabulator-field="구분"]:contains("MTTR")) {
  background-color: #e1f5fe;
}
</style>
