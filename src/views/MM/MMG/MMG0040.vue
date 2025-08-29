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
//   import * as commonjs from '@/assets/js/common.js';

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
      viewNm: '실사재고정보',
      menu_id: 'MMG0040',
      url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MMG0040",
      s_array: [
        { name: '창고명', type: 'text', column: 'WRHOUS_NM' },
        { name: '자재명', type: 'text', column: 'MTRIL_NM' },
        { name: '담당부서', type: 'text', column: 'CHRG_DEPT_NM' },
        { name: '담당자', type: 'text', column: 'CHARGER_NM' },
        { name: '자재타입', type: 'list', column: 'MTRIL_TY', options: [], all_at: 'Y' },
        { name: '조사일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['EXAMIN_DE_ST', 'EXAMIN_DE_ED'] },

      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '실사 재고 목록',
      g_array: [
        { title: '창고번호', field: 'WRHOUS_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '창고명', field: 'WRHOUS_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '자재타입', field: 'MTRIL_TY', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '자재코드', field: 'MTRIL_CODE', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '자재명', field: 'MTRIL_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '조사일', field: 'EXAMIN_DE', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '실사재고량', field: 'ACINS_INVNTRY_QY', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '담당부서', field: 'CHRG_DEPT_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '담당자', field: 'CHARGER_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' },
      ],
      currentGridData: []
    }
  },
  methods: {
    //   async setComm() {
    //     const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["MTRIL_TY", "PURCHS_UNIT", "UNTPC_SE"])
    //     return new Promise((resolve) => {
    //       resolve(retdata)
    //       console.log(retdata)
    //       this.$store.commit("setFM", retdata)
    //     })
    //   },
    handleGridDataUpdate(val) {
      this.currentGridData = val;
    }
  }
}
</script>