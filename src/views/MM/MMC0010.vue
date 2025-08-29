<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="grid_url"
                         :grid_data="currentGridData"/>
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id"/>
      </template>
      <template #gridComponent>
        <HDGridComponent :detail_grids="grids" :menu_id="menu_id" :is_row="is_row"
                         @update:gridData="handleGridDataUpdate"/>
      </template>
    </S2ViewComponent>
  </div>
</template>

<script>
import S2ViewComponent from '../../components/S2ViewComponent.vue'
import ButtonComponent from '../../components/ButtonComponent.vue'
import HDGridComponent from '../../components/HDGridComponent.vue'
import SearchComponent from '../../components/SearchComponent.vue'
import * as commonjs from '@/assets/js/common.js'
// import * as gridcol from '@/assets/js/gridcolumn.js'

export default {
  components: {
    ButtonComponent,
    HDGridComponent,
    SearchComponent,
    S2ViewComponent,
  },
  mounted () {
    this.setGridFocus()
    this.setComm()
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name) // 로그 저장 Action
  },
  data () {
    return {
      s_array: [
        { name: '발주번호', type: 'text', column: 'ORDER_NO' },
        { name: '거래처명', type: 'text', column: 'CUSTOMER_NM' },
        // { name: '구분', type: 'list', column: 'ORDER_SE', options: [], all_at: 'Y' },
        // { name: '담당부서', type: 'text', column: 'CHRG_DEPT_NM' },
        // { name: '담당자', type: 'text', column: 'CHARGER_NM' },
        {
          name: '발주일',
          type: 'date',
          fromto_at: true,
          difdt: 7,
          defval: 'N',
          period: 7,
          column: ['ORDER_DT_ST', 'ORDER_DT_ED'],
        },
      ],
      menu_id: 'MMC0010',
      viewNm: '발주정보',
      is_row: false,
      grids: [
        [
          {
            sn: 1,
            hor: 'hp100',
            ver: 'wp100',
            grid_id: 'table1of2',
            grid_url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.CollectGatewayPort + '/collect/MM/ERP_MMC0010',
            // grid_url: 'http://localhost:6900/collect/MM/ERP_MMC0010',
            grid_title: '발주 목록',
            grid_size: { width: '500px' },
            grid_columns: [
              { title: '발주서번호', field: 'ORDER_NO', width: 200, visible: true, editable: false, hozAlign: 'center', frozen: true, },
              { title: '회사ID', field: 'CMPNY_ID', width: 200, visible: false, editable: false, hozAlign: 'center', },
              { title: '발주서구분', field: 'ORDER_KB', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '발주업체코드', field: 'CUSTOMER_CD', width: 200, visible: true, editable: false, hozAlign: 'center', },
              { title: '발주업체', field: 'CUSTOMER_NM', width: 200, visible: true, editable: false, hozAlign: 'center', },
              { title: '발주일', field: 'ORDER_DT', width: 200, visible: true, editable: false, hozAlign: 'center', },
              { title: '입고요청일', field: 'RCV_ORDER_DT', width: 200, visible: true, editable: false, hozAlign: 'center', },
              { title: '납품장소', field: 'DELIVERY_DT', width: 200, visible: true, editable: false, hozAlign: 'center' },
              { title: '지불조건', field: 'PAY_TERM', width: 200, visible: true, editable: false, hozAlign: 'center' },
              { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' },
            ],
            currentGridData: [],
          }], [
          {
            sn: 2,
            hor: 'hp100',
            ver: 'wp100',
            grid_id: 'table2of2',
            grid_title: '발주 상세 목록',
            grid_size: { width: '500px' },
            grid_getcol: ['ORDER_NO'],
            grid_url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.CollectGatewayPort + '/collect/MM/ERP_MMC0011',
            // for local test
            // grid_url: 'http://localhost:6900/collect/MM/ERP_MMC0011',
            grid_columns: [
              { title: '순번', width: 80, field: 'SN', hozAlign: 'center', frozen: true },
              { title: '발주서번호', field: 'ORDER_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '발주순번', field: 'ORDER_SEQ', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '자재코드', field: 'MTRIL_CD', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '자재명', field: 'MTRIL_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '규격', field: 'STD_SIZE', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '발주량', field: 'ORDER_QTY', width: 120, visible: true, editable: false, hozAlign: 'right', },
              { title: '단가', field: 'UNIT', width: 120, visible: true, editable: false, hozAlign: 'right', },
              { title: '금액', field: 'AMOUNT', width: 120, visible: true, editable: false, hozAlign: 'right', },
              { title: '프로젝트번호', field: 'PRJCT_NO', width: 120, visible: true, editable: false, hozAlign: 'center', },
              { title: '프로젝트순번', field: 'PRJCT_SEQ', width: 120, visible: true, editable: false, hozAlign: 'center', },
              { title: '투입공정', field: 'WORK_CD', width: 120, visible: true, editable: false, hozAlign: 'center', },
              { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' },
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
    setGridFocus () {
      this.$store.dispatch('updateFG', this.grid_id1)
    },
    handleGridDataUpdate (val) {
      this.currentGridData = val
    },
    async setComm () {
      const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ['MJR_TY'])
      return new Promise((resolve) => {
        resolve(retdata)
        this.$store.commit('setFM', retdata)
      })
    },
  },
}

</script>