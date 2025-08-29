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
  import MonoGridComponent from '@/components/MonoGridComponent.vue';
  import SearchComponent from '@/components/SearchComponent.vue';
  import S1ViewComponent from '@/components/S1ViewComponent.vue';
  import * as commonjs from '@/assets/js/common.js';
  import * as gridcol from '@/assets/js/gridcolumn.js';

  export default {
    components: {
      ButtonComponent,
      MonoGridComponent,
      SearchComponent,
      S1ViewComponent
    },
    async mounted() {
      this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
      const visibleSettings = await this.fetchVisibleColumns();
      this.applyVisibleSettings(visibleSettings);
    },
    data() {
      return {
        viewNm: '단가계약정보',
        menu_id: 'MMA0010',
        url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/ERP_MMA0010",
        s_array: [
          { name: '자재타입', type: 'list', column: 'MATERIAL_TYPE', options: ["전체", "본드류", "암면류", "LAMINA류", "기타자재류"], all_at: 'Y'},
          { name: '자재명', type: 'text', column: 'MATERIAL_NAME' },
          { name: '거래처명', type: 'text', column: 'CUSTOMER_NAME' },
          { name: '적용일', type: 'date', fromto_at:true, defval: 'Y', difdt:5,  column: ['UNIT_DT_START', 'UNIT_DT_END'] },
        ],
        grid_id: 'table1',
        grid_size: { width: '500px' },
        grid_title: '단가 계약 목록',
        g_array: [
            { title: '자재명', field: 'MATERIAL_NAME', width: 200, visible: true, editable: false, hozAlign: 'center' },
            { title: '생산처코드', field: 'OUTER_CD', width: 120, visible: true, editable: false, hozAlign: 'center'},
            { title: '자재종류', field: 'MATERIAL_TYPE', width: 120, visible: true, editable: false, hozAlign: 'center' },
            { title: '자재코드', field: 'MATERIAL_CD', width: 200, visible: true, editable: false, hozAlign: 'center' },
            { title: '거래처명', field: 'CUSTOMER_NAME', width: 180, visible: true, editable: false, hozAlign: 'center' },
            { title: '적용일', field: 'UNIT_DT', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true, formatter: gridcol.DateFormatter },
            { title: '단가', field: 'UNIT_AT', width: 175, visible: true, editable: false, hozAlign: 'center', },
          ],
          currentGridData: []
      }
    },
    methods: {
      async setComm() {
        const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["MTRIL_TY", "PURCHS_UNIT", "UNTPC_SE"])
        return new Promise((resolve) => {
          resolve(retdata)
          console.log(retdata)
          this.$store.commit("setFM", retdata)
        })
      },
      handleGridDataUpdate(val) {
        this.currentGridData = val;
      },

      // 컬럼 visible 여부 가져오기
      async fetchVisibleColumns() {
        const cmpny_id = this.$route.params.cmpny_id;
        const menu_id = this.menu_id;
        // const url = 'http://127.0.0.1:8000/common/SMA0070_V?cmpny_id=' + cmpny_id + '&menu_id=' + menu_id;
        const url = "http://" + this.$store.state.Hostname + ":" + this.$store.state.SupplyGatewayPort + "/common/SMA0070_V?cmpny_id=" + cmpny_id + "&menu_id=" + menu_id;
        const response = await this.$http.get(url);
        return response.data; // 서버에서 COL_NM, USE_AT 형태의 배열을 리턴한다고 가정
      },

      // visible 세팅하기
      applyVisibleSettings(visibleSettings) {
        const colVisibleMap = {};
        visibleSettings.forEach(col => {
          colVisibleMap[col.COL_NM] = col.USE_AT === 'Y';
        });

        this.g_array = this.g_array.map(col => ({
          ...col,
          visible: colVisibleMap[col.field] !== undefined ? colVisibleMap[col.field] : col.visible
        }));
      }


    }
  }
  </script>

  <style>
  .tbtb{
    width: 100%;
    border-collapse: collapse;
  }

  .tr-top{
    border-bottom: 1px solid #f1f1f1;
  }
</style>