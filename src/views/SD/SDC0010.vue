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
  // data() {
  //   return {
  //     s_array: [
  //       { name: '계약번호', type: 'text', column: 'CNTRCT_NO' },
  //       { name: '출하번호', type: 'text', column: 'SHIPMNT_NO' },
  //       { name: '프로젝트명', type: 'text', column: 'PRJCT_NM'},
  //       { name: '거래처명', type: 'text', column: 'BCNC_NM'},
  //       { name: '담당부서', type: 'text', column: 'CHRG_DEPT_NM' },
  //       { name: '담당자', type: 'text', column: 'CHARGER_NM' },
  //       { name: '출하예정일', type: 'date', defval: 'Y', fromto_at: true, notval: true, difdt:1, column: ['SHIPMNT_START', 'SHIPMNT_END'] },
  //     ],
  //     menu_id: "SDC0010",
  //     viewNm: '출하정보',
  //     is_row: true,
  //     grids: [
  //       [
  //         {
  //           sn: 1,
  //           hor: 'h211',
  //           ver: 'wp100',
  //           grid_id: 'table1of2',
  //           grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/SD/SDC0010",
  //           // grid_url: "http://localhost:7301/collect/SD/SDC0010",
  //           grid_title: '출하 목록',
  //           grid_size: { width: '500px' },
  //           grid_columns: [
  //             { title: '출하번호', width: 120, field: 'SHIPMNT_NO', hozAlign: "center", frozen: true },
  //             { title: '계약번호', width: 120, field: 'CNTRCT_NO', hozAlign: 'center', frozen: true },
  //             { title: '프로젝트번호', width: 110, field: 'PRJCT_NO', hozAlign: 'center', frozen: true },
  //             { title: '프로젝트명', width: 230, field: 'PRJCT_NM', hozAlign: "left", frozen: true },
  //             { title: '거래처ID', width: 120, field: 'BCNC_ID', hozAlign: "center"},
  //             { title: '거래처명', width: 230, field: 'BCNC_NM', hozAlign: "left" },
  //             { title: '납기예정일', width: 130, field: 'DEDT_PREARNGE_DE', hozAlign: "center", formatter: gridcol.DateFormatter},
  //             { title: '납기일', width: 130, field: 'DEDT_DE', hozAlign: "center", formatter: gridcol.DateFormatter},
  //             { title: '출하예정일', width: 130, field: 'SHIPMNT_PRESENTN_DE', hozAlign: "center", formatter: gridcol.DateFormatter},
  //             { title: '담당부서', width: 150, field: 'CHRG_DEPT_NM', hozAlign: "center"},
  //             { title: '담당자', width: 130, field: 'CHARGER_NM', hozAlign: "center"},
  //             { title: '배송주소', width: 300, field: 'DLVY_ADRES', hozAlign: "left"},
  //             { title: '비고', width: 400, field: 'RM', hozAlign: "left"},
  //           ],
  //           currentGridData: []
  //         }], [
  //         {
  //           sn: 2,
  //           hor: 'h200',
  //           ver: 'wp100',
  //           grid_id: 'table2of2',
  //           grid_title: '출하 상세 목록',
  //           grid_size: { width: '500px' },
  //           grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/SD/SDC0011",
  //           // grid_url: "http://localhost:7301/collect/SD/SDC0011",
  //           grid_getcol: ['SHIPMNT_NO'],
  //           grid_columns: [
  //             { title: '출하번호', width: 120, field: 'SHIPMNT_NO', visible: false, hozAlign: "center", frozen: true },
  //             { title: '순번', width: 80, field: 'SN', hozAlign: "center", frozen: true },
  //             { title: '자재코드', width: 170, field: 'MTRIL_CODE', hozAlign: "center", frozen: true },
  //             { title: '자재명', width: 230, field: 'MTRIL_NM', hozAlign: "left", frozen: true },
  //             { title: '단위', width: 100, field: 'UNIT', hozAlign: "center" },
  //             { title: '계획수량', width: 100, field: 'QY', hozAlign: "right" },
  //             { title: '출하수량', width: 100, field: 'SHIPMNT_DRCT_QY', hozAlign: "right" },
  //             { title: 'LOT NO', width: 300, field: 'LOT_NO', hozAlign: "left" },
  //             { title: '비고', width: 510, field: 'RM', hozAlign: "left" },
  //           ]
  //         }
  //       ]]
  //   }
  // },
    data() {
    return {
      s_array: [
        { name: '납품번호', type: 'text', column: 'SUPPLY_NO'},
        // { name: '출하번호', type: 'text', column: 'SHIPMNT_NO' },
        // { name: '프로젝트명', type: 'text', column: 'PRJCT_NM'},
        { name: '거래처명', type: 'text', column: 'CUSTOMER_NM'},
        // { name: '담당부서', type: 'text', column: 'CHRG_DEPT_NM' },
        // { name: '담당자', type: 'text', column: 'CHARGER_NM' },
        // { name: '출하예정일', type: 'date', defval: 'Y', fromto_at: true, notval: true, difdt:1, column: ['SHIPMNT_START', 'SHIPMNT_END'] },
      ],
      menu_id: "SDC0010",
      viewNm: '납품정보',
      is_row: true,
      grids: [
        [
          {
            sn: 1,
            hor: 'h211',
            ver: 'wp100',
            grid_id: 'table1of2',
           // grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/SD/SDC0010",
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/SD/ERP_SDC0010",
            // grid_url: "http://localhost:6900/collect/SD/ERP_SDC0010",  //커밋 시 위 코드 주석 원복!!
            grid_title: '납품 목록',
            grid_size: { width: '500px' },
            grid_columns: [
              { title: '납품번호', width: 150, field: 'SUPPLY_NO', hozAlign: "center", frozen: true },
              { title: '납품차수', width: 120, field: 'SUPPLY_SEQ', hozAlign: "center", frozen: true },
              { title: '수량', width: 120, field: 'ORDER_QT', hozAlign: "center", frozen: true },
              { title: '단가', width: 120, field: 'UNIT_AT', hozAlign: "center", frozen: true },
              { title: '금액', width: 120, field: 'AMOUNT_AT', hozAlign: "center", frozen: true },
              { title: '주문서번호', width: 150, field: 'ORDER_NO', hozAlign: "center", frozen: true },
              { title: '주문서일련번호', width: 150, field: 'SEQ_NO', hozAlign: "center", frozen: true },
              { title: '거래명세서번호', width: 150, field: 'EXDOCU_NO', hozAlign: "center", frozen: true },
              { title: '거래명세서 일련번호', width: 300, field: 'EXSEQ_NO', hozAlign: "center", frozen: true }
            ],
            currentGridData: []
          }], [
          {
            sn: 2,
            hor: 'h200',
            ver: 'wp100',
            grid_id: 'table2of2',
            grid_title: '납품 상세 목록',
            grid_size: { width: '500px' },
            //grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/SD/SDC0011",
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/SD/ERP_SDC0011",
            // grid_url: "http://localhost:6900/collect/SD/ERP_SDC0011", //커밋 시 위 코드 주석 원복!!
            grid_getcol: ['SUPPLY_NO'],
            grid_columns: [
              { title: '거래처명', width: 230, field: 'CUSTOMER_NM', hozAlign: "left" },
              { title: '납품일자', width: 130, field: 'SUPPLY_DT', hozAlign: "center", formatter: gridcol.DateFormatter},
              { title: '영업담당자', width: 120, field: 'EMP_NM', hozAlign: "center"},
              { title: 'lc번호', width: 170, field: 'LC_NO', hozAlign: "center", frozen: true },
              { title: 'lc일자', width: 130, field: 'LC_DT', hozAlign: "center", formatter: gridcol.DateFormatter },
              { title: '화폐종류', width: 120, field: 'MONEY_CD', hozAlign: "center", frozen: true },
              { title: '환율', width: 120, field: 'EXTRATE_AT', hozAlign: "center", frozen: true },
              { title: '세액구분', width: 120, field: 'TAX_KB', hozAlign: "center", frozen: true },
              { title: '비고', width: 160, field: 'REMARK_TX', hozAlign: "left" },
              { title: '차수', width: 120, field: 'DEGREE_NO', hozAlign: "left" },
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