<template>
  <div>
    <S4ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent 
          :menu_id="menu_id" 
          :grid_columns="dynamicColumns"
          :grid_data="gridData"
          :grid_title="grid_title"
          :delt_code="s_array"
          :search_data="$store.state.searchData[menu_id]"
        />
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
              :show_sum_row="true"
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
    console.log('=== MSC0010 mounted ===');
    
    // 초기 동적 컬럼 설정 (빈 배열로 시작)
    this.dynamicColumns = [
      { title: '제품명', field: 'PRODUCT_NAME', hozAlign: "left", width: '150', frozen: true }
    ];
    
    // 컴포넌트 마운트 후 데이터 가져오기
    this.$nextTick(() => {
      console.log('MSC0010 mounted - nextTick에서 데이터 로드 시작');
      this.fetchData();
    });
  },
  data() {
    return {
      viewNm: '일일생산계획현황',
      menu_id: 'MSC0010',
      // 데이터 공유를 위한 속성들
      chartData: null,
      gridData: null,
      dynamicColumns: [], // 동적 컬럼 저장
      s_array: [
        { name: '조회년월', type: 'month', column: 'MONTH', defval: 'Y' },
        { name: '제품명', type: 'text', column: 'PRODUCT' },
      ],
      charts: [
        [
          {
            sn: 1,
            ver: 'wp100',
            chart_id: 'chartContainer',
            chart_title: '일일 생산계획 현황',
            chart_height: 400,
            chart_type: 'stackedColumn',
            // chart_max 제거 - 데이터에 맞춰 자동 스케일링
            // chart_url을 명시적으로 null로 설정하여 독립적인 데이터 요청 방지
            chart_url: null
          }
        ]
      ],
      // MonoGridComponent props
      grid_id: 'table1of1',
      // grid_url 제거 - 데이터는 부모에서 전달받음
      grid_title: '월별 생산계획 현황',
      grid_size: { width: '100%' },
      grid_pk: ['PRODUCT_NAME'],
      grid_defval: {}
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
      const endpoint = '/collect/MS/MSC0010';
      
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
     * 데이터에 따라 동적으로 그리드 컬럼을 생성
     */
    generateDynamicColumns(data) {
      if (!data || data.length === 0) {
        console.log('데이터가 없어 기본 컬럼 사용');
        this.dynamicColumns = [
          { title: '제품명', field: 'PRODUCT_NAME', hozAlign: "left", width: '150', frozen: true }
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
          { title: '제품명', field: 'PRODUCT_NAME', hozAlign: "left", width: '150', frozen: true }
        ];

      // 숫자 키들로 동적 컬럼 생성
      numberKeys.forEach(key => {
        columns.push({
          title: `${key}`,
          field: key,
          hozAlign: "right",
          width: '70',
          formatter: (cell) => this.numberFormatter(cell.getValue())
        });
      });

      console.log('생성된 동적 컬럼들:', columns);
      this.dynamicColumns = columns;
      
      // 컬럼 업데이트 후 DOM 업데이트 완료 대기
      return this.$nextTick();
    },

    /**
     * 서버에서 데이터를 한 번만 가져와서 차트와 그리드에 공유
     * 중복 요청을 방지하여 성능을 개선합니다.
     */
    async fetchData() {
      try {
        // 검색 조건을 store에서 가져오기
        let searchParams = this.$store.state.searchData[this.menu_id] || {};
        searchParams.CMPNY_ID = this.$route.params.cmpny_id; // 회사 ID 조건 추가

        console.log('=== 검색 조건 확인 ===');
        console.log('menu_id:', this.menu_id);
        console.log('store.searchData 전체:', this.$store.state.searchData);
        console.log('현재 메뉴 검색 조건:', searchParams);
        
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
            console.log(`빈 값 제거: ${key}`);
          }
        });
        
        // TYPE 파라미터 추가
        searchParams.TYPE = 'Q';
        
        console.log('최종 검색 파라미터 (빈 값 제거 후):', searchParams);
        
        console.log('=== MSC0010 데이터 요청 디버그 정보 ===');
        console.log('Store Hostname:', this.$store.state.Hostname);
        console.log('최종 요청 URL:', this.dataUrl);
        console.log('검색 파라미터:', searchParams);
        console.log('=========================================');
        
        // 서버 요청
        const response = await this.$http.get(this.dataUrl, { params: searchParams });
        
        // 서버 응답 확인
        console.log('=== 서버 응답 전체 ===');
        console.log('response:', response);
        console.log('response.data:', response.data);
        console.log('response.data 타입:', typeof response.data);
        
        // 응답 데이터 구조 확인
        if (response.data && response.data.body && Array.isArray(response.data.body)) {
          const responseData = response.data.body;
          console.log('=== 서버 원본 데이터 구조 분석 ===');
          console.log('데이터 건수:', responseData.length);
          
          if (responseData.length > 0) {
            console.log('첫 번째 행 전체:', responseData[0]);
            console.log('첫 번째 행 키들:', Object.keys(responseData[0]));
            
            // 숫자 컬럼들의 원본 값 확인
            const sampleRow = responseData[0];
            console.log('=== 숫자 컬럼 원본 값 확인 ===');
            for (let i = 1; i <= 31; i++) {
              const value = sampleRow[String(i)];
              if (value !== null && value !== undefined && value !== '') {
                console.log(`${i}일:`, value, `(타입: ${typeof value})`);
              }
            }
          }
          
          // 1. 먼저 동적 컬럼을 생성
          console.log('1. 동적 컬럼 생성 시작');
          await this.generateDynamicColumns(responseData);
          console.log('1. 동적 컬럼 생성 완료:', this.dynamicColumns);
          
          // 2. 차트용 데이터 설정
          console.log('2. 차트 데이터 설정');
          this.chartData = responseData;
          
          // 3. 그리드용 데이터 설정 (nextTick으로 컬럼 업데이트 완료 후 실행)
          this.$nextTick(() => {
            console.log('3. 그리드 데이터 설정');
            this.gridData = responseData;
            console.log('nextTick gridData:', this.gridData);
            console.log('nextTick dynamicColumns:', this.dynamicColumns);
          });
        } else {
          console.warn('응답 데이터가 없습니다.');
          this.chartData = [];
          this.gridData = [];
          this.dynamicColumns = [
            { title: '제품명', field: 'PRODUCT_NAME', hozAlign: "left", width: '150', frozen: true }
          ];
        }
      } catch (error) {
        console.error('데이터 로드 실패:', error);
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
        
        console.log('엑셀 파일 다운로드 완료');
        
      } catch (error) {
        console.error('엑셀 다운로드 오류:', error);
        alert('엑셀 다운로드 중 오류가 발생했습니다.');
      }
    },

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
      
      // 0인 경우 빈 문자열 반환 (깔끔한 표시를 위해)
      if (numValue === 0) {
        return '';
      }
      
      // 천단위 컴마 적용
      return numValue.toLocaleString('ko-KR');
    }
  }
};
</script>