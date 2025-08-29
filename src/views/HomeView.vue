<template>
  <div class="home-view-container">
    <S9ViewComponent :viewNm="viewNm">
      <template #gridComponent>
        <HDGridMainComponent :detail_grids="grids" :is_row="true" />
      </template>
    </S9ViewComponent>
  </div>
</template>

<script>
import S9ViewComponent from '@/components/S9ViewComponent.vue';
import HDGridMainComponent from '@/components/HDGridMainComponent.vue';

export default {
  name: 'HomeView',
  components: {
    S9ViewComponent,
    HDGridMainComponent
  },
  mounted() {
    this.$store.commit('setBC', { TYPE: 'Q' });
    // HomeView가 마운트될 때 footer를 고정
    this.fixFooter();
  },
  beforeUnmount() {
    // HomeView가 언마운트될 때 footer 고정 해제
    this.unfixFooter();
  },
  methods: {
    fixFooter() {
      const footer = document.querySelector('footer');
      if (footer) {
        footer.style.position = 'fixed';
        footer.style.bottom = '0';
        footer.style.left = '0';
        footer.style.right = '0';
        footer.style.zIndex = '100'; // footer보다 사이드바가 위에 오도록 z-index 낮춤
        footer.style.width = '100%';
        footer.style.height = '30px';
        footer.style.lineHeight = '30px';
        footer.style.padding = '0 20px';
        footer.style.display = 'flex';
        footer.style.justifyContent = 'space-between';
        footer.style.backgroundColor = '#CCD1DE';
        footer.style.color = '#676767';
      }
      
      // 왼쪽 사이드바가 footer보다 위에 오도록 z-index 설정
      const leftSidebar = document.querySelector('.splitpanes__pane:first-child');
      if (leftSidebar) {
        leftSidebar.style.zIndex = '200';
      }
      
      // splitpanes spliter가 footer보다 위에 오도록 z-index 설정
      const spliter = document.querySelector('.splitpanes__splitter');
      if (spliter) {
        spliter.style.zIndex = '150';
      }
    },
    unfixFooter() {
      const footer = document.querySelector('footer');
      if (footer) {
        footer.style.position = '';
        footer.style.bottom = '';
        footer.style.left = '';
        footer.style.right = '';
        footer.style.zIndex = '';
        footer.style.width = '';
        footer.style.height = '';
        footer.style.lineHeight = '';
        footer.style.padding = '';
        footer.style.display = '';
        footer.style.justifyContent = '';
        footer.style.backgroundColor = '';
        footer.style.color = '';
      }
      
      // 사이드바 z-index 원복
      const leftSidebar = document.querySelector('.splitpanes__pane:first-child');
      if (leftSidebar) {
        leftSidebar.style.zIndex = '';
      }
      
      // spliter z-index 원복
      const spliter = document.querySelector('.splitpanes__splitter');
      if (spliter) {
        spliter.style.zIndex = '';
      }
    }
  },
  data() {
    const cmpnyId = this.$route.params.cmpny_id;
    console.log(cmpnyId);
    const host = this.$store.state.Hostname;
    const port = this.$store.state.CollectGatewayPort; // local 테스트용 - 배포시 활성화
    const url = (suffix) => `http://${host}:${port}/collect/HM/${suffix}`; // local 테스트용 - 배포시 활성화
    // const url = (suffix) => `http://localhost:7301/collect/HM/${suffix}`; // local 테스트용 - 배포시 제거
    console.log(host);

    const customGridDate = (offsetDays) => {
      const date = new Date();
      date.setDate(date.getDate() + offsetDays);
      return date.toISOString().split('T')[0];
    };

    const makeDefaultRows = (count = 3) => {
      return Array.from({ length: count }, (_, idx) => ({ G_INDEX: `D${idx}`, STAT: '', CMPNY_ID: cmpnyId }));
    };

    return {
      viewNm: 'HOME',
      grids: [
        // 1줄 2개
        [
          {
            sn: 1,
            hor: 'hp100',
            ver: 'wp100',
            grid_id: 'grid01',
            grid_title: '수주현황',
            grid_url: url("ERP_HOME_01"),
            grid_columns: [
              { title: '프로젝트번호', width: 120, field: 'PROJECT_NO' },
              { title: '제품군', field: 'GROUP_NM' },
              { title: '예상납기일자', width: 120, field: 'SCHED_DT' },
              { title: '화종', field: 'MONEY_CD_NM' },
              { title: '환율', field: 'EXTRATE_AT' },
              { title: '수량', width: 120, field: 'QUANTITY_QT' },
              { title: '단가', field: 'UNIT_AT' },
              { title: '수주상태', field: 'STATE_KB' },
            ],
            grid_defval: makeDefaultRows(),
            // grid_date: '기준일자 : ' + customGridDate(-7) + ' ~ ' + customGridDate(0)
            grid_date: '예상납기일자 : ' + '2025-01-01' + ' ~ ' + '2025-12-31'
          },
          {
            sn: 2,
            hor: 'hp100',
            ver: 'wp100',
            grid_id: 'grid02',
            grid_title: '생산계획현황',
            grid_url: url("ERP_HOME_02"),
            grid_columns: [
              { title: '품목코드', field: 'OUTER_CD' },
              { title: '데크명', field: 'DECK_NM' },
              { title: '고객사', field: 'CUSTOMER_NM' },
              { title: '계획일자', field: 'PLAN_DT' },
              { title: '계획수량', field: 'QUANTITY_QT' },
            ],
            grid_defval: makeDefaultRows(),
            grid_date: '계획일자 : ' + customGridDate(0) + ' ~ ' + customGridDate(28)
          }
        ],
        // 2줄
        [
          {
            sn: 3,
            hor: 'hp100',
            ver: 'wp100',
            grid_id: 'grid03',
            grid_title: '일일생산실적',
            grid_url: url("ERP_HOME_03"),
            grid_columns: [
              { title: '프로젝트번호', field: 'PROJECT_NO' },
              { title: '작업일자', width: 120, field: 'WORK_DT' },
              { title: '작업공정', field: 'WORK_CD' },
              { title: '생산처', field: 'OUTER_CD' },
              { title: '입고수량', field: 'INPUT_QT' },
              { title: '출고수량', field: 'OUTPUT_QT' },
              { title: '재고수량', field: 'STOCK_QT' },
            ],
            grid_defval: makeDefaultRows(),
            grid_date: '작업일자 : ' + customGridDate(-28) + ' ~ ' + customGridDate(0)
          },
          {
            sn: 4,
            hor: 'hp100',
            ver: 'wp100',
            grid_id: 'grid04',
            grid_title: '출하실적',
            grid_url: url("ERP_HOME_04"),
            grid_columns: [
              { title: '프로젝트번호', width: 120, field: 'PROJECT_NO' },
              { title: '출하번호', width: 120, field: 'DELIVORD_NO' },
              { title: 'Pallet No', field: 'PALLET_NO' },
              { title: '제품군코드', field: 'OUTER_CD' },
              { title: 'Pallet No', field: 'GROUP_CD' },
              { title: '출하일자', width: 120, field: 'OUTPUT_DT' },
              { title: '차종', field: 'KIND_CD' },
            ],
            grid_defval: makeDefaultRows(),
            grid_date: '출하일자 : ' + customGridDate(-28) + ' ~ ' + customGridDate(0)
          }
        ],
        // 3줄
        [
          {
            sn: 5,
            hor: 'hp100',
            ver: 'wp100',
            grid_id: 'grid05',
            grid_title: '발주',
            grid_url: url("ERP_HOME_05"),
            grid_columns: [
              { title: '품목코드', field: 'OUTER_CD' },
              { title: '발주번호', field: 'ORDER_NO' },
              { title: '고객사', field: 'CUSTOMER_NM' },
              { title: '발주일자', field: 'ORDER_DT' },
              { title: '입고일자', field: 'INPUT_DT' },
            ],
            grid_defval: makeDefaultRows(),
            grid_date: '발주일자 : ' + customGridDate(-28) + ' ~ ' + customGridDate(0)
          },
          {
            sn: 6,
            hor: 'hp100',
            ver: 'wp100',
            grid_id: 'grid06',
            grid_title: '재고',
            grid_url: url("ERP_HOME_06"),
            grid_columns: [
              { title: '품목코드', field: 'OUTER_CD' },
              { title: 'LOT번호', field: 'LOT_NO' },
              { title: '타입', field: 'TYPE_TX' },
              { title: '재고수량', field: 'STOCK_QT' },
              { title: '단위', field: 'UNIT_AT' },
            ],
            grid_defval: makeDefaultRows(),
            grid_date: '기준일자 : ' + customGridDate(0)
          }
        ]
      ]
    };
  }
};
</script>

<style scoped>
.home-view-container {
  position: relative;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.home-view-container :deep(.contents-wrap) {
  flex: 1;
  display: flex;
  flex-direction: column;
  height: calc(100vh - 130px); /* header(60px) + mdi(40px) + footer(30px) */
  max-height: calc(100vh - 130px);
  overflow: auto;
}
</style>
