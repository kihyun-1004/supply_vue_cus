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
//import * as gridcol from '@/assets/js/gridcolumn.js';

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
        { name: '작업일자', type: 'date', defval: 'Y', fromto_at:true, difdt: 1, column: ['OPERT_START', 'OPERT_END'] },
        { name: '계획일자', type: 'date', defval: 'Y', fromto_at:true, difdt: 1, column: ['PLAN_START', 'PLAN_END'] },
        { name: '설비명', type: 'text', column: 'EQP_NM' },
        { name: '지시구분', type: 'list', column: 'DRCT_SE', options: [], all_at: 'Y' },
        { name: '완료여부', type: 'list', column: 'OPERT_COMPT_AT', options: [], all_at: 'Y' },
        { name: '작업내용', type: 'text', column: 'OPERT_CN' },
        { name: '작업조직', type: 'text', column: 'CHRG_DEPT_NM' },
      ],
      menu_id: "EMA0020",
      viewNm: '점검계획실적',
      is_row: true,
      grids: [
        [
          {
            sn: 1,
            hor: 'h220',
            ver: 'wp100',
            grid_id: 'table1of2',
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/EM/EMA0020",
            // grid_url: "http://localhost:7301/collect/EM/EMA0020",
            grid_title: '설비점검 실적목록',
            grid_size: { width: '500px' },
            grid_columns: [
              { title: '작업일자', width: 140, field: 'OPERT_DE', hozAlign: "center", frozen: true },
              { title: '계획일자', width: 140, field: 'PLAN_DE', hozAlign: 'center', frozen: true },
              { title: '설비번호', width: 110, field: 'EQP_NO', hozAlign: 'center', frozen: true },
              { title: '설비명', width: 220, field: 'EQP_NM', hozAlign: "left", frozen: true },
              { title: '지시구분', width: 170, field: 'DRCT_SE', hozAlign: "center", frozen: true },
              { title: '계획시간', width: 210, field: 'PLAN', hozAlign: "center" },
              { title: '점검시간', width: 210, field: 'OPERT', hozAlign: "center" },
              { title: '정지시간', width: 130, field: 'STOP_TIME', hozAlign: "center" },
              { title: '작업활동', width: 180, field: 'OPERT_ACT', hozAlign: "left" },
              { title: '작업내용', width: 180, field: 'OPERT_CN', hozAlign: "left" },
              { title: '완료여부', width: 130, field: 'OPERT_COMPT_AT', hozAlign: "center" },
              { title: '공수', width: 130, field: 'MH', hozAlign: "center" },
              { title: '작업조직', width: 130, field: 'CHRG_DEPT_NM', hozAlign: "center" },
              { title: '비고', width: 300, field: 'RM', hozAlign: "left" },
              { title: '작업시작시간', width: 120, field: 'BEGIN_TIME', visible: false, hozAlign: "center",},
            ],
            currentGridData: [],
          }], [
          {
            sn: 2,
            hor: 'h230',
            ver: 'wp100',
            grid_id: 'table2of2',
            grid_title: '설비점검 실적항목 목록',
            grid_size: { width: '500px' },
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/EM/EMA0030",
            // grid_url: "http://localhost:7301/collect/EM/EMA0030",
            grid_getcol: ['EQP_NO', 'OPERT_DE', 'BEGIN_TIME'],
            grid_columns: [
              { title: '검사항목명', width: 300, field: 'PRSEC_IEM_NM', hozAlign: "left", frozen: true },
              { title: '판정', width: 150, field: 'JDGMNT', hozAlign: "center"},
              { title: '첨부파일', width: 250, field: 'GROUP_FILE_ID', hozAlign: "center"},
              { title: '비고', width: 890, field: 'RM', hozAlign: "left" },
            ]
          }
        ]],
      currentGridData: [],
    };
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
    handleGridDataUpdate({ grid_id, data }) {
      if (grid_id === 'table1of2') {
        this.currentGridData = data;
      }
    }
  }
}
</script>