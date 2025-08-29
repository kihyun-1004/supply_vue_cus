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
import ButtonComponent from '@/components/ButtonComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import HDGridComponent from '@/components/HDGridComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
  components: {
    ButtonComponent,
    HDGridComponent,
    SearchComponent,
    S2ViewComponent
  },
  mounted() {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      s_array: [
        { name: '견적서명', type: 'text', column: 'ESTMT_NM' },
        { name: '거래처명', type: 'text', column: 'BCNC_NM' },
        { name: '모발주 회사', type: 'text', column: 'M_ORDER_CMPNY' },
        { name: '견적상태', type: 'list', column: 'ESTMT_STTUS', options: [], all_at: 'Y' },
        { name: '담당부서', type: 'text', column: 'CHRG_DEPT_NM' },
        { name: '담당자', type: 'text', column: 'CHARGER_NM' },
        { name: '견적제출일', type: 'date', defval: 'Y', fromto_at: true, notval: true, difdt:1, column: ['ESTMT_START', 'ESTMT_END'] },
        { name: '납품예정일', type: 'date', defval: 'Y', fromto_at: true, notval: true, difdt:1, column: ['DEDT_START', 'DEDT_END'] },
      ],
      menu_id: "SDA0010",
      viewNm: '견적정보',
      is_row: true,
      grids: [
        [
          {
            sn: 1,
            hor: 'h211',
            ver: 'wp100',
            grid_id: 'table1of2',
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/SD/SDA0010",
            // grid_url: "http://localhost:7301/collect/SD/SDA0010",
            grid_title: '견적 목록',
            grid_size: { width: '500px' },
            grid_columns: [
              { title: '견적번호', width: 120, field: 'ESTMT_NO', hozAlign: "center", frozen: true },
              { title: '견적서명', width: 160, field: 'ESTMT_NM', hozAlign: 'left', frozen: true },
              { title: '거래처ID', width: 110, field: 'BCNC_ID', hozAlign: 'center', frozen: true },
              { title: '거래처명', width: 220, field: 'BCNC_NM', hozAlign: "left", frozen: true },
              { title: '모발주회사', width: 170, field: 'M_ORDER_CMPNY', hozAlign: "left", frozen: true },
              { title: '외화통화', width: 80, field: 'CRRNCY', hozAlign: "center" },
              { title: '환율', width: 120, field: 'EHGT', hozAlign: "right", formatter:gridcol.AmountFormatter },
              { title: '견적금액(외화)', width: 150, field: 'FGCRY_AMOUNT', hozAlign: "right", formatter:gridcol.AmountFormatter },
              { title: '견적금액(원화)', width: 150, field: 'WON_AMOUNT', hozAlign: "right", formatter:gridcol.AmountFormatter },
              { title: '견적상태', width: 120, field: 'ESTMT_STTUS', hozAlign: "center" },
              { title: '견적요청일', width: 130, field: 'ESTMT_REQUST_DE', hozAlign: "center", formatter: gridcol.DateFormatter },
              { title: '견적접수일', width: 130, field: 'ESTMT_RCEPT_DE', hozAlign: "center", formatter: gridcol.DateFormatter },
              { title: '견적제출일', width: 130, field: 'ESTMT_PRESENTN_DE', hozAlign: "center", formatter: gridcol.DateFormatter },
              { title: '납기예정일', width: 130, field: 'DEDT_PREARNGE_DE', hozAlign: "center", formatter: gridcol.DateFormatter },
              { title: '담당부서', width: 230, field: 'CHRG_DEPT_NM', hozAlign: "center" },
              { title: '담당자', width: 130, field: 'CHARGER_NM', hozAlign: "center" },
              { title: '비고', width: 300, field: 'RM', hozAlign: "left" },
            ],
            currentGridData: []
          }], [
          {
            sn: 2,
            hor: 'h200',
            ver: 'wp100',
            grid_id: 'table2of2',
            grid_title: '견적 상세 목록',
            grid_size: { width: '500px' },
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/SD/SDA0011",
            // grid_url: "http://localhost:7301/collect/SD/SDA0011",
            grid_getcol: ['ESTMT_NO'],
            grid_columns: [
              { title: '견적번호', width: 120, field: 'ESTMT_NO', visible: false, hozAlign: "center", frozen: true },
              { title: '순번', width: 80, field: 'SN', hozAlign: "center", frozen: true },
              { title: '자재코드', width: 120, field: 'MTRIL_CODE', hozAlign: "center", frozen: true },
              { title: '자재명', width: 200, field: 'MTRIL_NM', hozAlign: "left", frozen: true },
              { title: '단위', width: 120, field: 'UNIT', hozAlign: "center" },
              { title: '수량', width: 120, field: 'ESTMT_QY', hozAlign: "right" },
              { title: '외화통화', width: 120, field: 'CRRNCY', hozAlign: "center" },
              { title: '견적단가(외화)', width: 120, field: 'FGCRY_UNTPC', hozAlign: "right", formatter:gridcol.AmountFormatter },
              { title: '견적금액(외화)', width: 120, field: 'FGCRY_AMOUNT', hozAlign: "right", formatter:gridcol.AmountFormatter },
              { title: '견적단가(원화)', width: 120, field: 'WON_UNTPC', hozAlign: "right", formatter:gridcol.AmountFormatter },
              { title: '견적금액(원화)', width: 120, field: 'WON_AMOUNT', hozAlign: "right", formatter:gridcol.AmountFormatter },
              { title: '비고', width: 350, field: 'RM', hozAlign: "left" },
            ]
          }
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
    handleGridDataUpdate(val) {
        this.currentGridData = val;
    }
  }
}
</script>