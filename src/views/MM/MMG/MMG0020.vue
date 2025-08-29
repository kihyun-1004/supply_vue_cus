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
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import HDGridComponent from '@/components/HDGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import * as commonjs from '@/assets/js/common.js';
// import * as gridcol from '@/assets/js/gridcolumn.js';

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
      s_array: [
        { name: '자재코드', type: 'text', column: 'MTRIL_CODE' },
        { name: '자재명', type: 'text', column: 'MTRIL_CODE' },
        { name: '자재타입', type: 'list', column: 'MTRIL_TY', options: [], all_at: 'Y' },
        { name: '사용여부', type: 'list', column: 'USE_AT', options: [], all_at: 'Y' },
      ],
      menu_id: 'MMG0020',
      viewNm: '자재재고위치정보',
      is_row: false,
      grids: [
        [
          {
            sn: 1,
            hor: 'hp100',
            ver: 'wp30',
            grid_id: 'table1of2',
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MMG0020",
            grid_title: '자재 목록',
            grid_size: { width: '500px' },
            grid_columns: [
              { title: '자재타입', field: 'MTRIL_TY', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '자재코드', field: 'MTRIL_CODE', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '자재명', field: 'MTRIL_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '사용여부', field: 'USE_AT', width: 120, visible: true, editable: false, hozAlign: 'center' },
            ],
            currentGridData: []
          }], [
          {
            sn: 2,
            hor: 'hp100',
            ver: 'wp70',
            grid_id: 'table2of2',
            grid_title: '자재 위치 목록',
            grid_size: { width: '500px' },
            grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MMG0021",
            grid_columns: [
              { title: '창고번호', field: 'WRHOUS_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '창고명', field: 'WRHOUS_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '창고분류', field: 'WRHOUS_CL', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '사내/외구분', field: 'WNMPY_OUTCMPNY_SE', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '수량', field: 'USEFUL_QY', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '담당부서', field: 'CHRG_DEPT_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
              { title: '담당자', field: 'CHARGER_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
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
    setGridFocus() {
      this.$store.dispatch('updateFG', this.grid_id1);
    },
    async setComm() {
      const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["USE_AT"])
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