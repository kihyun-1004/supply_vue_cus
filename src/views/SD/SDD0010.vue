<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="url" :grid_data="currentGridData" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
      </template>
      <template #gridComponent>
        <MonoGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_url="url"
                           :grid_title="grid_title" :menu_id="menu_id" @update:gridData="handleGridDataUpdate" />
      </template>
    </S1ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
  components: {
    ButtonComponent,
    MonoGridComponent,
    SearchComponent,
    S1ViewComponent
  },
  mounted() {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      viewNm:'매출 정보',
      menu_id: "SDD0010",
      // url: "http://"+this.$store.state.Hostname+":"+this.$store.state.CollectGatewayPort+"/collect/SD/SDD0010",
      url: "http://"+this.$store.state.Hostname+":"+this.$store.state.CollectGatewayPort+"/collect/SD/ERP_SDD0010",
      // url: "http://localhost:7301/collect/SD/ERP_SDD0010",
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '매출 목록',
      // s_array: [
      //   { name: '청구번호', type: 'text', column: 'RQEST_NO' },
      //   { name: '계약번호', type: 'text', column: 'CNTRCT_NO' },
      //   { name: '프로젝트명', type: 'text', column: 'PRJCT_NM' },
      //   { name: '담당부서', type: 'text', column: 'CHRG_DEPT_NM' },
      //   { name: '담당자', type: 'text', column: 'CHARGER_NM' },
      //   { name: '계약일', type: 'date', defval: 'Y', fromto_at: true, notval: true, difdt:1, column: ['CNTRCT_START', 'CNTRCT_END'] },
      //   { name: '매출일', type: 'date', defval: 'Y', fromto_at: true, notval: true, difdt:1, column: ['SELNG_START', 'SELNG_END'] },
      // ],
      // g_array: [
      //   { title: '청구번호', width: 120, field: 'RQEST_NO', hozAlign: "center", frozen:true },
      //   { title: '계약번호', width: 120, field: 'CNTRCT_NO', hozAlign: 'center', frozen:true},
      //   { title: '프로젝트번호', width: 150, field: 'PRJCT_NO', hozAlign: 'center', frozen:true},
      //   { title: '프로젝트명', width: 200, field: 'PRJCT_NM', hozAlign: "left", frozen:true },
      //   { title: '거래처ID', width: 100, field: 'BCNC_ID', hozAlign: "center"},
      //   { title: '거래처명', width: 210, field: 'BCNC_NM', hozAlign: "left" },
      //   { title: '계약일', width: 130, field: 'CNTRCT_DE', hozAlign: "center", formatter: gridcol.DateFormatter },
      //   { title: '매출일', width: 130, field: 'SELNG_DE', hozAlign: "center", formatter: gridcol.DateFormatter },
      //   {//create column group
      //     title:'계약', visible: true, hozAlign: 'center',
      //       columns:[
      //       {title:"통화", field:"SDB_CRRNCY", width: 120, visible: true, hozAlign: 'center'},
      //       {title:"환율", field:"SDB_EHGT", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter},
      //       {title:"외화금액", field:"SDB_FGCRY_AMOUNT", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter},
      //       {title:"원화금액", field:"SDB_WON_AMOUNT", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter},
      //       ],
      //   },
      //   {//create column group
      //     title:'매출', visible: true, hozAlign: 'center',
      //       columns:[
      //       {title:"통화", field:"SDD_CRRNCY", width: 120, visible: true, hozAlign: 'center'},
      //       {title:"환율", field:"SDD_EHGT", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter},
      //       {title:"외화금액", field:"SDD_FGCRY_AMOUNT", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter},
      //       {title:"원화금액", field:"SDD_WON_AMOUNT", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter},
      //       ],
      //   },
      //   { title: '담당부서', width: 80, field: 'CHRG_DEPT_NM', hozAlign: "center" },
      //   { title: '담당자', width: 120, field: 'CHARGER_NM', hozAlign: "center" },
      //   { title: '비고', width: 300, field: 'RM', hozAlign: "left" },
      // ],
      s_array: [
        { name: '거래처', type: 'text', column: 'CUSTOMER_NM'}
      ],
      g_array: [
        { title: '회사', field: 'CMPNY_ID', width: 150, hozAlign: 'center', visible: false },  
        { title: '거래처코드', width: 200, field: 'CUSTOMER_CD', hozAlign: "center", visible: false},
        { title: '납기일', width: 170, field: 'PLAN_YM', hozAlign: "center", formatter:gridcol.DateFormatter},
        { title: '거래처코드', width: 200, field: 'CUSTOMER_CD', hozAlign: "center", visible: false},
        { title: '거래처명', width: 300, field: 'CUSTOMER_NM', hozAlign: "left"},
        { title: '순위', width: 120, field: 'SORT_NB', hozAlign: "center"},
        //{ title: '금액', width: 200, field: 'AMOUNT_AT', hozAlign: "right", formatter:gridcol.AmountFormatter},
        { title: '제품류', width: 200, field: 'PROD_KB', hozAlign: "center"},
        { title: '수량', width: 200, field: 'PLAN_QT', hozAlign: "center"},
      ],
      currentGridData: []
    }
  },
  methods: {
    handleGridDataUpdate(val) {
        this.currentGridData = val;
    }
  }
}
</script>