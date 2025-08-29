<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="grid_url" :grid_data="currentGridData" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
      </template>
      <template #gridComponent>
        <HDGridComponent :detail_grids="grids" :menu_id="menu_id" :is_row="is_row" @update:gridData="handleGridDataUpdate" />
      </template>
    </S2ViewComponent>
  </div>
</template>

<script>
import S2ViewComponent from '../../components/S2ViewComponent.vue';
import ButtonComponent from '../../components/ButtonComponent.vue';
import HDGridComponent from '../../components/HDGridComponent.vue';
import SearchComponent from '../../components/SearchComponent.vue';
import * as commonjs from '@/assets/js/common.js';
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
  components: {
    ButtonComponent,
    HDGridComponent,
    SearchComponent,
    S2ViewComponent
  },
  mounted() {
    this.setGridFocus();
    this.setComm();
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name); // 로그 저장 Action
  },
  data() {
    return {
      // s_array: [
      //   { name: '발주번호', type: 'text', column: 'ORDER_NO' },
      //   { name: '입고번호', type: 'text', column: 'WRHOUSNG_NO' },
      //   { name: '거래처명', type: 'text', column: 'CMPNY_NM' },
      //   { name: '구분', type: 'list', column: 'WRHOUSNG_SE', options: [], all_at: 'Y' },
      //   { name: '운송방법', type: 'text', column: 'TRNSPRT_MTH' },
      //   { name: '납품장소', type: 'text', column: 'DVYFG_PLACE' },
      //   { name: '입고예정일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['WRHOUSNG_PREARNGE_DE_ST', 'WRHOUSNG_PREARNGE_DE_ED'] },
      //   { name: '입고일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['WRHOUSNG_DE_ST', 'WRHOUSNG_DE_ED'] },
      // ],
          s_array: [
        { name: '입고번호', type: 'text', column: 'INPUT_NO' },
        // { name: '입고자재', type: 'list', column: 'INPUT_MAT', options: [], all_at: 'Y' },
        { name: '자재분류', type: 'list', column: 'INPUT_MAT', options: [
              { value: '', label: '전체' }
            , { value: '본드류', label: '본드류' }
            , { value: '기타자재', label: '기타자재' }
            , { value: '암면류', label: '암면류' }
            , { value: 'LAMINA류', label: 'LAMINA류' }
            , { value: '필름류', label: '필름류' }
          ], all_at: 'Y'
        },
       // { name: '입고일자', type: 'date', column: 'INPUT_DT' },
        { name: '입고일자', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['INPUT_DT_ST', 'INPUT_DT_ED'] },
      ],
      menu_id: 'MMD0010',
      viewNm: '입고정보',
      is_row: false,
      grids: [
        [
          {
            sn: 1,
            hor: 'hp100',
            ver: 'wp100',
            grid_id: 'table1of2',
            // grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MMD0010",
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/ERP_MMD0010",
            // grid_url: "http://localhost:6900/collect/MM/ERP_MMD0010", // 로컬 테스트용
            grid_title: '입고 목록',
            grid_size: { width: '500px' },
            // grid_columns: [
            //   { title: '입고번호', field: 'WRHOUSNG_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
            //   { title: '입고구분', field: 'WRHOUSNG_SE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
            //   { title: '거래처ID', field: 'BCNC_ID', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
            //   { title: '거래처명', field: 'CMPNY_NM', width: 200, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '발주일', field: 'ORDER_DE', width: 200, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '입고예정일', field: 'WRHOUSNG_PREARNGE_DE', width: 200, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '입고일', field: 'WRHOUSNG_DE', width: 200, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '외화통화', field: 'CRRNCY', width: 120, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '환율', field: 'EHGT', width: 120, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '입고금액(외화)', field: 'FGCRY_AMOUNT', width: 120, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '입고금액(원화)', field: 'WON_AMOUNT', width: 120, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '담당부서', field: 'CHRG_DEPT_NM', width: 200, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '담당자', field: 'CHARGER_NM', width: 200, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '운송방법', field: 'TRNSPRT_MTH', width: 200, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '납품장소', field: 'DVYFG_PLACE', width: 200, visible: true, editable: false, hozAlign: 'center' },
            //   { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' },
            // ],
            grid_columns: [
              { title: '생산처', field: 'OUTER_CD', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
              { title: '입고번호', field: 'INPUT_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
              { title: '입고구분', field: 'INPUT_KB', width: 100, visible: true, editable: false, hozAlign: 'center', frozen: true },
              { title: '입고자재', field: 'INPUT_MAT', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
              { title: '입고일자', field: 'INPUT_DT', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true, formatter: gridcol.DateFormatter},
              { title: '입고업체', field: 'CUSTOMER_CD', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
              { title: '프로젝트번호', field: 'PROJECT_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
              { title: '자재코드', field: 'MATERIAL_CD', width: 150, visible: true, editable: false, hozAlign: 'center', frozen: true },
              { title: '비고', field: 'REMARK_TX', width: 100, visible: true, editable: false, hozAlign: 'center' },
              { title: '발주서번호', field: 'ORDER_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true}
            ],
            currentGridData: []
          }], [

// 입고 상세 목록 grid (제거)
          // {
          //   sn: 2,
          //   hor: 'hp100',
          //   ver: 'wp100',
          //   grid_id: 'table2of2',
          //   grid_title: '입고 상세 목록',
          //   grid_size: { width: '500px' },
          //   grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MMD0011",
          //   grid_columns: [
          //     { title: '일련번호', field: 'WRHOUSNG_SEQ_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
          //     { title: '자재코드', field: 'MTRIL_CODE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
          //     { title: '자재명', field: 'MTRIL_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
          //     { title: '중량', field: 'WT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '중량단위', field: 'WT_UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '두께', field: 'THICK', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '길이', field: 'LT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '폭', field: 'BT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '밀도', field: 'DN', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '가공종류', field: 'PRCSS_KND', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '재질', field: 'MTRQLT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '색상', field: 'COLOR', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '표준여부', field: 'STD_AT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: 'SPEC', field: 'SPEC', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '규격', field: 'STNDRD', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '규격종류', field: 'STNDRD_UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '규격X', field: 'STNDRD_X', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '규격Y', field: 'STNDRD_Y', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '규격Z', field: 'STNDRD_Z', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '입고단위', field: 'UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '입고수량', field: 'WRHOUSNG_QY', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '양품수량', field: 'FAIR_QY', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '불량수량', field: 'BADN_QY', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '외화통화', field: 'CRRNCY', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '입고단가(외화)', field: 'FGCRY_UNTPC', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '입고금액(외화)', field: 'FGCRY_AMOUNT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '입고단가(원화)', field: 'WON_UNTPC', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '입고금액(원화)', field: 'WON_AMOUNT', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '프로젝트번호', field: 'PRJCT_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '프로젝트명', field: 'PRJCT_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '발주번호', field: 'ORDER_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '발주일련번호', field: 'ORDER_SEQ_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '창고번호', field: 'WRHOUS_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '창고명', field: 'WRHOUS_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: 'LOT NO', field: 'LOT_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
          //     { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' },
          //   ]
          // }
        ]]
    }
  },
  computed: {
    grid_url() {
      return this.grids[0][0].grid_url;
    },
    g_array() {
      return this.grids[0][0].grid_columns;
    },
    grid_title() {
      return this.grids[0][0].grid_title;
    }
  },
  methods: {
    setGridFocus() {
      this.$store.dispatch('updateFG', this.grid_id1);
    },
    async setComm() {
      const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["MJR_TY"])
      return new Promise((resolve) => {
        resolve(retdata)
        this.$store.commit("setFM", retdata)
      })
    },
    handleGridDataUpdate(val) {
        this.currentGridData = val;
    }
  },
}

</script>