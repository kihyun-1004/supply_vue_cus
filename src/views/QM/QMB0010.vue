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
        { name: '계측기번호', type: 'text', column: 'MEQ_NO' },
        { name: '계측기명', type: 'text', column: 'MEQ_NM' },
        { name: '설치장소', type: 'text', column: 'INSTL_PLACE' },
        { name: '구분', type: 'list', column: 'MEQ_SE', options: [], all_at: 'Y' },
        { name: '사용여부', type: 'list', column: 'USE_AT', options: [], all_at: 'Y' },
      ],
      menu_id: "QMB0010",
      viewNm: '계측기현황',
      is_row: true,
      grids: [
        [
          {
            sn: 1,
            hor: 'h211',
            ver: 'wp100',
            grid_id: 'table1of2',
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/QM/QMB0010",
            //grid_url: "http://localhost:7301/collect/QM/QMB0010",
            grid_title: '계측기 목록',
            grid_size: { width: '500px' },
            grid_columns: [
              { title: '계측기번호', width: 130, field: 'MEQ_NO', hozAlign: "center", frozen: true },
              { title: '계측기명', width: 180, field: 'MEQ_NM', hozAlign: 'left', frozen: true },
              { title: '구분', width: 130, field: 'MEQ_SE', hozAlign: 'center', frozen: true },
              { title: '모델번호', width: 180, field: 'MODEL_NO', hozAlign: "center"},
              { title: '시리얼번호', width: 180, field: 'SERIAL_NO', hozAlign: "center"},
              { title: '관리단위', width: 80, field: 'MANAGE_UNIT', hozAlign: "center" },
              { title: '관리수량', width: 80, field: 'MANAGE_QY', hozAlign: "right"},
              { title: '제조사', width: 220, field: 'MAKR', hozAlign: "left"},
              { title: '설치일', width: 150, field: 'INSTL_DE', hozAlign: "center", formatter: gridcol.DateFormatter },
              { title: '보증만료일', width: 150, field: 'ASSRNC_END_DE', hozAlign: "center", formatter: gridcol.DateFormatter  },
              { title: '설치장소', width: 180, field: 'INSTL_PLACE', hozAlign: "left"},
              { title: '순번', width: 80, field: 'SN', hozAlign: "center"},
              { title: '담당부서', width: 160, field: 'CHRG_DEPT_NM', hozAlign: "left"},
              { title: '담당자', width: 130, field: 'CHARGER_NM', hozAlign: "center" },
              { title: '사용여부', width: 130, field: 'USE_AT', hozAlign: "center" },
              { title: '비고', width: 300, field: 'RM', hozAlign: "left" },
            ],
            currentGridData: []
          }], [
          {
            sn: 2,
            hor: 'h200',
            ver: 'wp100',
            grid_id: 'table2of2',
            grid_title: '검교정 이력',
            grid_size: { width: '500px' },
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/QM/QMB0011",
            grid_getcol: ['MEQ_NO'],
            grid_columns: [
              { title: '보전주기', width: 120, field: 'PRESV_CYCLE', hozAlign: "center", frozen: true },
              { title: '검교정일', width: 150, field: 'ATHRZ_CRRC_DE', hozAlign: "center", frozen: true, formatter: gridcol.DateFormatter  },
              { title: '담당부서', width: 250, field: 'CHRG_DEPT_NM', hozAlign: "left"},
              { title: '담당자', width: 250, field: 'CHARGER_NM', hozAlign: "center"},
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