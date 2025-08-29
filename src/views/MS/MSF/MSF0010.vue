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
        <ChartComponent 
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
              :grid_columns="dynamicColumns"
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
import ChartComponent from '@/components/ChartComponent.vue';
import SumGridComponent from '@/components/SumGridComponent.vue';

export default {
  components: {
    ButtonComponent,
    S4ViewComponent,
    SearchComponent,
    ChartComponent,
    SumGridComponent
  },
  mounted() {
    console.log('=== MSF0010 mounted ===');
    
    // 초기 동적 컬럼 설정
    this.dynamicColumns = [
      { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '100', frozen: true },
      { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '120', frozen: true },
      { title: '구분', field: 'GUBUN', hozAlign: "center", width: '120', frozen: true }
    ];
    
    // 컴포넌트 마운트 후 데이터 가져오기
    this.$nextTick(() => {
      console.log('MSF0010 mounted - nextTick에서 데이터 로드 시작');
      this.fetchData();
    });
  },
  data() {
    return {
      viewNm: '수율 및 성과 현황',
      menu_id: 'MSF0010',
      // 데이터 공유를 위한 속성들
      chartData: [],
      gridData: [],
      rawData: [],
      dynamicColumns: [], // 동적 컬럼 저장
      s_array: [
        { name: '조회년월', type: 'month', column: 'MONTH', defval: 'Y' },
        { name: '자재명', type: 'text', column: 'PRODUCT' },
      ],
      // ChartComponent 설정
      charts: [
        [
          {
            sn: 1,
            ver: 'wp100',
            chart_id: 'yieldChartContainer',
            chart_title: '수율 목표 및 성과',
            chart_height: 400,
            chart_type: 'line',
            chart_url: '', // 빈 문자열로 설정하여 외부 데이터 사용
            showTotal: false, // 합계 라인 숨김
            chart_config: {
              // 차트 설정 추가
              animationEnabled: true,
              toolTip: { shared: true },
              legend: { 
                enabled: false // 범례 숨김
              },
              axisX: {
                minimum: 1,
                maximum: 31,
                interval: 2,
                labelFormatter: function(e) {
                  return e.value + '일';
                }
              },
              axisY: {
                title: '', // Y축 제목 제거
                minimum: 0,
                maximum: 100,
                interval: 10
              }
            }
          }
        ]
      ],
      // SumGridComponent props
      grid_id: 'table1of1',
      grid_title: '수율 및 성과 현황',
      grid_size: { width: '100%' },
      grid_pk: ['MTRIL_NM', 'GUBUN'],
      grid_defval: {}
    };
  },
  computed: {
    /**
     * API 요청 URL을 동적으로 생성
     * store의 Hostname과 포트를 조합하여 올바른 URL 구성
     */
    chartUrl() {
      const hostname = this.$store.state.Hostname;
      const port = '6900';
      const endpoint = '/collect/MS/MSF0010';
      if (hostname.startsWith('http://') || hostname.startsWith('https://')) {
        return `${hostname}:${port}${endpoint}`;
      } else {
        return `http://${hostname}:${port}${endpoint}`;
      }
    },
    gridUrl() {
      const hostname = this.$store.state.Hostname;
      const port = '6900';
      const endpoint = '/collect/MS/MSF0011';
      if (hostname.startsWith('http://') || hostname.startsWith('https://')) {
        return `${hostname}:${port}${endpoint}`;
      } else {
        return `http://${hostname}:${port}${endpoint}`;
      }
    }
  },

  watch: {
    /**
     * 차트 데이터 변화 감지
     */
    chartData: {
      handler(newValue) {
        console.log('차트 데이터 변화 감지:', newValue);
        console.log('차트 데이터 길이:', newValue ? newValue.length : 0);
        
        if (newValue && Array.isArray(newValue) && newValue.length > 0) {
          console.log('첫 번째 차트 데이터 샘플:', newValue[0]);
          console.log('차트 데이터 구조 확인:');
          newValue.forEach((item, index) => {
            console.log(`  [${index}] ${item.name || item.제품명 || item.PRODUCT_NAME}:`, 
                       Object.keys(item).filter(key => !isNaN(parseInt(key))).length + '개 일별 데이터');
          });
        }
      },
      deep: true,
      immediate: true
    },
    
    /**
     * BC(Button Control) 상태 변화를 감지하여 버튼 액션 처리
     * ButtonComponent에서 발생한 이벤트를 처리합니다.
     */
    '$store.state.BC': {
      handler(newValue) {
        if (newValue && newValue.TYPE) {
          console.log('BC 상태 변화 감지:', newValue);
          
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
            // 필요한 경우 다른 타입들도 추가 가능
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
     * 검색 실행 시 호출되는 이벤트 핸들러
     * SearchComponent에서 검색이 실행될 때마다 데이터를 새로 가져옵니다.
     */
    handleSearchExecuted() {
      console.log('검색 실행됨 - 데이터 가져오기 시작');
      this.fetchData();
    },

    /**
     * 차트 데이터를 ChartComponent가 이해할 수 있는 형태로 변환
     */
    transformChartData(rawData) {
      console.log('=== 차트 데이터 변환 시작 ===', rawData);
      
      if (!rawData || rawData.length === 0) {
        console.log('변환할 차트 데이터가 없습니다');
        return [];
      }

      // 모든 행에서 숫자 키들을 수집하여 전체 키 목록 생성
      const allNumberKeys = new Set();
      rawData.forEach(row => {
        Object.keys(row).forEach(key => {
          if (!isNaN(parseInt(key))) {
            allNumberKeys.add(key);
          }
        });
      });
      
      // 숫자 키들을 정렬
      const sortedKeys = Array.from(allNumberKeys).sort((a, b) => parseInt(a) - parseInt(b));
      console.log('전체 숫자 키들:', sortedKeys);

      // ChartComponent가 기대하는 형태로 변환
      const transformedData = rawData.map(row => {
        const name = `${row['GUBUN'] || ''}`;
        
        // 변환된 행 생성 (ChartComponent가 찾는 필드명 사용)
        const transformedRow = {
          name: name,
          제품명: name,
          PRODUCT_NAME: name,
          GUBUN: row['GUBUN'],
          MTRIL_NM: row['MTRIL_NM'],
          MTRIL_CODE: row['MTRIL_CODE']
        };

        // 모든 숫자 키에 대해 값 설정 (없으면 0으로 설정)
        sortedKeys.forEach(key => {
          transformedRow[key] = row[key] !== undefined ? Number(row[key]) : 0;
        });

        console.log(`변환된 행 [${name}]:`, transformedRow);
        return transformedRow;
      });

      console.log('변환된 차트 데이터:', transformedData);
      return transformedData;
    },

    /**
     * 데이터에 따라 동적으로 그리드 컬럼을 생성
     */
    generateDynamicColumns(data) {
      if (!data || data.length === 0) {
        console.log('데이터가 없어 기본 컬럼 사용');
        this.dynamicColumns = [
          { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '100', frozen: true },
          { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '120', frozen: true },
          { title: '구분', field: 'GUBUN', hozAlign: "center", width: '120', frozen: true }
        ];
        return Promise.resolve();
      }

      console.log('=== 동적 컬럼 생성 시작 ===');
      const firstRow = data[0];
      const allKeys = Object.keys(firstRow);
      console.log('첫 번째 행의 모든 키:', allKeys);

      // 숫자 키들만 추출하여 정렬
      const numberKeys = allKeys
        .filter(key => !isNaN(parseInt(key)))
        .sort((a, b) => parseInt(a) - parseInt(b));
      
      console.log('추출된 숫자 키들:', numberKeys);

      // 기본 컬럼들 생성
      const columns = [
        { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '100', frozen: true },
        { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '120', frozen: true },
        { title: '구분', field: 'GUBUN', hozAlign: "center", width: '120', frozen: true }
      ];

      // 숫자 키들로 동적 컬럼 생성 (일별 데이터)
      numberKeys.forEach(key => {
        columns.push({
          title: `${key}`,
          field: key,
          hozAlign: "right",
          width: '60',
          formatter: (cell) => this.valueFormatter(cell.getValue(), cell.getRow().getData()['GUBUN'])
        });
      });

      console.log('생성된 동적 컬럼들:', columns);
      
      // 동적 컬럼 업데이트 전에 안전장치 추가
      try {
        this.dynamicColumns = columns;
        console.log('동적 컬럼 업데이트 완료');
      } catch (error) {
        console.error('동적 컬럼 업데이트 오류:', error);
        // 오류 발생 시 기본 컬럼으로 복원
        this.dynamicColumns = [
          { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '100', frozen: true },
          { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '120', frozen: true },
          { title: '구분', field: 'GUBUN', hozAlign: "center", width: '120', frozen: true }
        ];
      }
      
      // 컬럼 업데이트 후 DOM 업데이트 완료 대기
      return this.$nextTick();
    },

    /**
     * 그리드용 데이터 변환
     * 자재코드 필드 추가 및 데이터 정리
     */
    transformGridData(data) {
      console.log('=== 그리드 데이터 변환 시작 ===');
      
      if (!data || data.length === 0) {
        console.log('그리드 데이터가 없습니다');
        return [];
      }

      // 데이터는 이미 올바른 한글 필드명을 가지고 있으므로 그대로 사용
      const transformedData = data;

      console.log('변환된 그리드 데이터:', transformedData);
      return transformedData;
    },

    /**
     * 서버에서 데이터를 한 번만 가져와서 차트와 그리드에 공유
     * 중복 요청을 방지하여 성능을 개선합니다.
     */
    async fetchData() {
      try {
        // 검색 조건을 store에서 가져오기
        let searchParams = this.$store.state.searchData[this.menu_id] || {};
        console.log('원본 searchParams:', searchParams);
        
        if (!searchParams.MONTH) {
          const currentDate = new Date();
          const currentMonth = currentDate.getFullYear() + '-' + String(currentDate.getMonth() + 1).padStart(2, '0');
          searchParams.MONTH = currentMonth;
        }
        
        // 빈 값 제거 전 로그
        console.log('빈 값 제거 전 searchParams:', searchParams);
        
        Object.keys(searchParams).forEach(key => {
          if (searchParams[key] === '' || searchParams[key] === null || searchParams[key] === undefined) {
            delete searchParams[key];
          }
        });
        
        // 파라미터 매핑 (UI 필드명 -> 백엔드 파라미터명)
        const apiParams = {
          TYPE: 'Q',
          MONTH: searchParams.MONTH,
          MTRIL_NM: searchParams.PRODUCT || null
        };
        
        // null 값 제거
        Object.keys(apiParams).forEach(key => {
          if (apiParams[key] === null || apiParams[key] === undefined || apiParams[key] === '') {
            delete apiParams[key];
          }
        });
        
        console.log('최종 API 파라미터:', apiParams);

        // 1. 차트 데이터 (합계)
        const chartResponse = await this.$http.get(this.chartUrl, { params: apiParams });
        console.log('차트 API 호출 URL:', this.chartUrl);
        console.log('차트 API 파라미터:', apiParams);
        console.log('차트 응답 데이터:', chartResponse.data);
        if (chartResponse.data && chartResponse.data.body && Array.isArray(chartResponse.data.body)) {
          const filteredChartData = chartResponse.data.body.filter(row =>
            row['MTRIL_CODE'] === '' && row['MTRIL_NM'] === '합계'
          );
          console.log('필터링된 차트 데이터:', filteredChartData);
          
          // ChartComponent가 이해할 수 있는 형태로 데이터 변환
          this.chartData = this.transformChartData(filteredChartData);
        } else {
          console.log('차트 데이터가 없거나 형식이 잘못됨');
          this.chartData = [];
        }

        // 2. 그리드 데이터 (개별)
        const gridResponse = await this.$http.get(this.gridUrl, { params: apiParams });
        console.log('그리드 API 호출 URL:', this.gridUrl);
        console.log('그리드 API 파라미터:', apiParams);
        if (gridResponse.data && gridResponse.data.body && Array.isArray(gridResponse.data.body)) {
          const responseData = gridResponse.data.body.filter(row =>
            row['MTRIL_CODE'] !== '' && row['MTRIL_NM'] !== '합계'
          );
          this.rawData = responseData;
          
          // 동적 컬럼 생성 후 그리드 데이터 설정
          try {
            await this.generateDynamicColumns(responseData);
            this.gridData = this.transformGridData(responseData);
            console.log('그리드 데이터 설정 완료:', this.gridData.length, '건');
          } catch (error) {
            console.error('그리드 데이터 설정 오류:', error);
            // 오류 발생 시 기본값으로 설정
            this.gridData = [];
            this.dynamicColumns = [
              { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '100', frozen: true },
              { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '120', frozen: true },
              { title: '구분', field: 'GUBUN', hozAlign: "center", width: '120', frozen: true }
            ];
          }
        } else {
          this.gridData = [];
          this.rawData = [];
          this.dynamicColumns = [
            { title: '자재코드', field: 'MTRIL_CODE', hozAlign: "center", width: '100', frozen: true },
            { title: '자재명', field: 'MTRIL_NM', hozAlign: "left", width: '120', frozen: true },
            { title: '구분', field: 'GUBUN', hozAlign: "center", width: '120', frozen: true }
          ];
        }
      } catch (error) {
        this.chartData = [];
        this.gridData = [];
        this.rawData = [];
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
      console.log('인쇄 기능 실행');
      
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
        
        console.log('인쇄 스타일 적용 완료');
        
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
        console.error('인쇄 처리 중 오류:', error);
        alert('인쇄 처리 중 오류가 발생했습니다.\n\n다음 방법을 시도해 주세요:\n1. 키보드 Ctrl+P (또는 Cmd+P) 사용\n2. 브라우저 메뉴에서 "인쇄" 선택\n3. 인쇄 미리보기에서 용지 방향을 "가로"로 설정');
      }
    },

    /**
     * 엑셀 다운로드 기능 처리
     * 현재 그리드 데이터를 엑셀 파일로 다운로드합니다.
     */
    handleExcel() {
      console.log('엑셀 다운로드 기능 실행');
      
      try {
        if (!this.gridData || this.gridData.length === 0) {
          alert('다운로드할 데이터가 없습니다.');
          return;
        }
        
        // CSV 형태로 데이터 변환
        const headers = this.dynamicColumns.map(col => col.title).join(',');
        const csvData = this.gridData.map(row => {
          return this.dynamicColumns.map(col => {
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
        
        console.log('엑셀 파일 다운로드 완료');
        
      } catch (error) {
        console.error('엑셀 다운로드 오류:', error);
        alert('엑셀 다운로드 중 오류가 발생했습니다.');
      }
    },

    /**
     * 값 포맷터 - 구분에 따라 다른 포맷 적용
     */
    valueFormatter(value, division) {
      // null, undefined, 빈 문자열 처리
      if (value === null || value === undefined || value === '') {
        return '';
      }
      
      // 숫자로 변환 시도
      const numValue = parseFloat(value);
      
      // 숫자가 아닌 경우 원본 값 반환
      if (isNaN(numValue)) {
        return value;
      }
      
      // 0인 경우 빈 문자열 반환 (깔끔한 표시를 위해)
      if (numValue === 0) {
        return '';
      }
      
      // 구분에 따라 포맷 적용
      if (division && division.includes('%')) {
        // 퍼센트 데이터는 소수점 1자리 + %
        return numValue.toFixed(1) + '%';
      } else {
        // 중량 데이터는 천단위 컴마
        return numValue.toLocaleString('ko-KR');
      }
    }
  }
};
</script>

<style scoped>
.section-wrap {
  margin-top: 20px;
}
</style> 