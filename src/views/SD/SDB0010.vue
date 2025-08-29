<!-- 영업정보 - 수주정보 -->
<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id"
                         :grid_columns="g_array"
                         :grid_title="grid_title"
                         :grid_url="grid_url"
                         :grid_data="currentGridData"/>
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array"
                         :menu_id="menu_id"/>
      </template>
      <template #gridComponent>
        <HDGridComponent :detail_grids="grids"
                         :menu_id="menu_id"
                         :is_row="is_row"
                         @update:gridData="handleGridDataUpdate"/>
      </template>
    </S2ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue'
import SearchComponent from '@/components/SearchComponent.vue'
import S2ViewComponent from '@/components/S2ViewComponent.vue'
import HDGridComponent from '@/components/HDGridComponent.vue'
// import * as gridcol from '@/assets/js/gridcolumn.js'

export default {
  components: {
    ButtonComponent,
    HDGridComponent,
    SearchComponent,
    S2ViewComponent,
  },
  mounted () {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name)
  },
  data () {
    return {
      active: false,
      s_array: [
        { name: '프로젝트번호', type: 'text', column: 'PROJECT_NO' },
        { name: '거래처명', type: 'text', column: 'CUSTOMER_NM' },
      ],
      menu_id: 'SDB0010',
      viewNm: '수주정보',
      is_row: true,
      grids: [
        [
          {
            sn: 1,
            hor: 'h211',
            ver: 'wp100',
            grid_id: 'table1of2',
            grid_url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.CollectGatewayPort +
                '/collect/SD/ERP_SDB0010',
            // grid_url: 'http://127.0.0.1:6900/collect/SD/ERP_SDB0010',
            grid_title: '수주 목록',
            grid_size: { width: '500px' },
            grid_columns: [
              { title: '프로젝트번호', width: 230, field: 'PRJCT_NO', hozAlign: 'center' , frozen: true },
              { title: '프로젝트번호2', width: 230, field: 'PROJECT_NO', hozAlign: 'center', visible: false },
              { title: '프로젝트명', width: 230, field: 'PRJCT_NM', hozAlign: 'center', visible: false },
              { title: '거래처ID', width: 150, field: 'BCNC_ID', hozAlign: 'center', visible: false },
              { title: '거래처명', width: 200, field: 'BCNC_NM', hozAlign: 'center' },
              { title: '담당부서ID', width: 150, field: 'CHRG_DEPT', hozAlign: 'center', visible: false },
              { title: '담당부서명', width: 150, field: 'CHRG_DEPT_NM', hozAlign: 'center' },
              { title: '선종코드', width: 120, field: 'SHIPKIND_CD', hozAlign: 'center' },
              { title: '선주명', width: 200, field: 'OWNER_NM', hozAlign: 'center' },
              { title: 'Flag', width: 120, field: 'FLAG_CD', hozAlign: 'center' },
              { title: '선주인수일', width: 230, field: 'UNDERTAKE_DT', hozAlign: 'center' },
              { title: '선급코드', width: 200, field: 'SHIPCLASS_CE', hozAlign: 'center' },
              { title: '견적번호', width: 200, field: 'ESTMT_NO', hozAlign: 'center' },
              { title: '계약번호', width: 200, field: 'CNTRCT_NO', hozAlign: 'center' },
              { title: '비고', width: 400, field: 'RM', hozAlign: 'left' },
            ],
          }], [
          {
            sn: 2,
            hor: 'h200',
            ver: 'wp100',
            grid_id: 'table2of2',
            grid_title: '수주 상세 목록',
            grid_size: { width: '500px' },
            grid_url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.CollectGatewayPort +
                '/collect/SD/ERP_SDB0011',
            // grid_url: 'http://127.0.0.1:6900/collect/SD/ERP_SDB0011',
            grid_getcol: ['PROJECT_NO'],
            grid_columns: [
              { title: '순번', width: 80, field: 'SN', hozAlign: 'center', frozen: true },
              { title: '프로젝트번호', width: 150, field: 'PROJECT_NO', visible: true, hozAlign: 'center', frozen: true },
              { title: '제품군코드', width: 120, field: 'GROUP_CD', hozAlign: 'center', visible: false },
              { title: '제품군', width: 120, field: 'GROUP_NM', hozAlign: 'center', frozen: true },
              { title: '예상납기일자', width: 120, field: 'SCHED_DT', hozAlign: 'center', frozen: true },
              { title: '통화', width: 100, field: 'MONEY_CD', hozAlign: 'center' },
              { title: '환율', width: 100, field: 'EXTRATE_AT', hozAlign: 'right' },
              { title: '수량', width: 100, field: 'QUANTITY_QT', hozAlign: 'right' },
              { title: '단가', width: 100, field: 'UNIT', hozAlign: 'right' },
              { title: '금액', width: 100, field: 'AMOUNT', hozAlign: 'right' },
              { title: 'MAIN 여부', width: 100, field: 'MAIN_GB', hozAlign: 'center' },
              { title: '선행납기일자', width: 150, field: 'BSCED_DT', hozAlign: 'center' },
              { title: '수주상태', width: 100, field: 'STATE_GB', hozAlign: 'center' },
              { title: '취소사유', width: 100, field: 'REASON_CD', hozAlign: 'center' },
              { title: '비고', width: 300, field: 'RM', hozAlign: 'left' },
            ],
          },
        ]],
      currentGridData: [],
    }
  },
  computed: {
    grid_url () {
      return this.grids[0][0].grid_url
    },
    g_array () {
      return this.grids[0][0].grid_columns
    },
    grid_title () {
      return this.grids[0][0].grid_title
    },
  },
  methods: {
    handleGridDataUpdate (val) {
      this.currentGridData = val
    },
  },
}
</script>