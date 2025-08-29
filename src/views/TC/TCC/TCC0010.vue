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
        <ChartComponent 
          :detail_charts="charts" 
          :menu_id="menu_id" 
          :chart_data="chartData" 
          :disable_auto_search="true" 
        />
      </template>
      <template #gridComponent>
        <!-- HD 그리드 컴포넌트로 변경 (좌우 배치) -->
        <HDGridComponent 
          ref="hdGridComponent"
          :detail_grids="detail_grids"
          :menu_id="menu_id"
          :is_row="false"
        />
      </template>
    </S4ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import S4ViewComponent from '@/components/S4ViewComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import ChartComponent from '@/components/ChartComponent.vue';
import HDGridComponent from '@/components/HDGridComponent.vue';

export default {
  components: {
    ButtonComponent,
    S4ViewComponent,
    SearchComponent,
    ChartComponent,
    HDGridComponent
  },
  mounted() {
    console.log('=== TCC0010 mounted ===');
    
    // 컴포넌트 마운트 후 데이터 가져오기
    this.$nextTick(() => {
      console.log('TCC0010 mounted - nextTick에서 데이터 로드 시작');
      this.fetchData();
    });
  },
  data() {
    return {
      viewNm: '수율 및 성과 현황',
      menu_id: 'TCC0010',
      // 데이터 공유를 위한 속성들
      chartData: [],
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
            chart_url: null, // 독립적인 데이터 요청 방지
            showTotal: false // 합계 라인 숨김
          }
        ]
      ]
    };
  },
  computed: {
    /**
     * TCC0050 API URL
     */
    tcc0050Url() {
      const hostname = this.$store.state.Hostname;
      const port = '6900';
      const endpoint = '/collect/TC/TCC0050';
      
      if (hostname.startsWith('http://') || hostname.startsWith('https://')) {
        return `${hostname}:${port}${endpoint}`;
      } else {
        return `http://${hostname}:${port}${endpoint}`;
      }
    },
    /**
     * TCC0051 API URL
     */
    tcc0051Url() {
      const hostname = this.$store.state.Hostname;
      const port = '6900';
      const endpoint = '/collect/TC/TCC0051';
      
      if (hostname.startsWith('http://') || hostname.startsWith('https://')) {
        return `${hostname}:${port}${endpoint}`;
      } else {
        return `http://${hostname}:${port}${endpoint}`;
      }
    },
    /**
     * HD 그리드 설정 (좌우 배치)
     */
    detail_grids() {
      return [
        [
          {
            sn: 1,
            ver: 'col-6', // 50% 너비
            grid_id: 'tcc0010Grid',
            grid_title: '수율 및 성과 현황',
            grid_columns: this.getTcc0050Columns(),
            grid_size: { width: '100%' },
            grid_url: this.tcc0050Url,
            grid_pk: ['MATERIAL_NAME', 'DIVISION'],
            grid_defval: {},
            grid_getcol: ['MATERIAL_CODE', 'MATERIAL_NAME'], // TCC0051로 전달할 컬럼
            hor: ''
          }
        ],
        [
          {
            sn: 2,
            ver: 'col-6', // 50% 너비
            grid_id: 'tcc0011Grid',
            grid_title: '상세 현황',
            grid_columns: this.getTcc0051Columns(),
            grid_size: { width: '100%' },
            grid_url: this.tcc0051Url,
            grid_pk: ['MATERIAL_NAME', 'DIVISION'],
            grid_defval: {},
            hor: ''
          }
        ]
      ];
    }
  },
  watch: {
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
     * 검색 실행 핸들러
     */
    async handleSearchExecuted() {
      console.log('검색 실행됨 - 데이터 가져오기 시작');
      
      // 차트 데이터 로드
      await this.fetchData();
      
      // HDGridComponent가 완전히 마운트될 때까지 대기
      await this.$nextTick();
      
      // HDGridComponent의 SEARCH 메서드 호출
      if (this.$refs.hdGridComponent && typeof this.$refs.hdGridComponent.SEARCH === 'function') {
        setTimeout(() => {
          this.$refs.hdGridComponent.SEARCH();
        }, 500); // 추가 대기 시간
      }
    },

    /**
     * TCC0050 그리드 컬럼 정의
     */
    getTcc0050Columns() {
      return [
        { title: '자재코드', field: 'MATERIAL_CODE', hozAlign: "center", width: 100, frozen: true },
        { title: '자재명', field: 'MATERIAL_NAME', hozAlign: "left", width: 120, frozen: true },
        { title: '구분', field: 'DIVISION', hozAlign: "center", width: 120, frozen: true },
        // 동적 컬럼은 데이터 로드 후 추가됩니다
      ];
    },

    /**
     * TCC0051 그리드 컬럼 정의
     */
    getTcc0051Columns() {
      return [
        { title: '자재코드', field: 'MATERIAL_CODE', hozAlign: "center", width: 100, frozen: true },
        { title: '자재명', field: 'MATERIAL_NAME', hozAlign: "left", width: 120, frozen: true },
        { title: '구분', field: 'DIVISION', hozAlign: "center", width: 120, frozen: true },
        // 동적 컬럼은 데이터 로드 후 추가됩니다
      ];
    },

    /**
     * 차트 데이터 가져오기
     */
    async fetchData() {
      try {
        let searchParams = this.$store.state.searchData[this.menu_id] || {};
        
        console.log('=== 검색 조건 확인 ===');
        console.log('menu_id:', this.menu_id);
        console.log('store.searchData 전체:', this.$store.state.searchData);
        console.log('현재 메뉴 검색 조건:', searchParams);
        
        if (!searchParams.MONTH) {
          const currentDate = new Date();
          const currentMonth = currentDate.getFullYear() + '-' + String(currentDate.getMonth() + 1).padStart(2, '0');
          searchParams.MONTH = currentMonth;
          console.log('기본 MONTH 설정:', currentMonth);
        }
        
        Object.keys(searchParams).forEach(key => {
          if (searchParams[key] === '' || searchParams[key] === null || searchParams[key] === undefined) {
            delete searchParams[key];
            console.log(`빈 값 제거: ${key}`);
          }
        });
        
        searchParams.TYPE = 'Q';
        
        console.log('최종 검색 파라미터 (빈 값 제거 후):', searchParams);
        
        // TCC0050 데이터로 차트 데이터 생성
        const response = await this.$http.get(this.tcc0050Url, { params: searchParams });
        
        console.log('=== TCC0050 서버 응답 ===');
        console.log('response.data:', response.data);
        
        if (response.data && response.data.body && Array.isArray(response.data.body)) {
          const responseData = response.data.body;
          
          // 차트 데이터 설정 (퍼센트 데이터만 필터링)
          this.chartData = responseData
            .filter(row => {
              const division = row.DIVISION;
              return division && division.includes('%');
            })
            .map(row => ({
              ...row,
              name: row.DIVISION,
              제품명: row.DIVISION
            }));
          
          console.log('차트 데이터 설정 완료:', this.chartData);
        } else {
          console.warn('TCC0050 응답 데이터가 없습니다.');
          this.chartData = [];
        }
      } catch (error) {
        console.error('데이터 로드 실패:', error);
        this.chartData = [];
        
        if (this.$store.state.showErrorAlert) {
          this.$store.commit('showAlert', {
            type: 'error',
            message: '데이터를 불러오는 중 오류가 발생했습니다.'
          });
        }
      }
    },

    /**
     * 인쇄 기능
     */
    handlePrint() {
      console.log('인쇄 기능 실행');
      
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
        const printCSS = `
          @media print {
            @page { 
              size: A4 landscape; 
              margin: 1cm; 
            }
            
            .btn, button, input[type="button"], input[type="submit"],
            .pagebutton-box, .search-area, .print-hide {
              display: none !important;
            }
            
            body { 
              font-size: 12px !important; 
              color: black !important;
              background: white !important;
            }
            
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
        
        const existingStyle = document.getElementById('print-style');
        if (existingStyle) {
          existingStyle.remove();
        }
        
        const style = document.createElement('style');
        style.id = 'print-style';
        style.textContent = printCSS;
        document.head.appendChild(style);
        
        console.log('인쇄 스타일 적용 완료');
        
        setTimeout(() => {
          if (typeof window.print === 'function') {
            window.print();
          } else {
            alert('이 브라우저는 자동 인쇄를 지원하지 않습니다.\n\n키보드 단축키 Ctrl+P (또는 Cmd+P)를 사용하여 인쇄해 주세요.');
          }
          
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
     * 엑셀 다운로드 기능
     */
    handleExcel() {
      console.log('엑셀 다운로드 기능 실행');
      // HDGridComponent의 내장 엑셀 다운로드 기능을 사용합니다
      alert('포커스된 그리드의 엑셀 다운로드 기능을 사용해주세요.');
    }
  }
};
</script>

<style scoped>
.section-wrap {
  margin-top: 20px;
}
</style> 