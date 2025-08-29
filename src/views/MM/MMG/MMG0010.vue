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
      viewNm: '완제품재고현황',
      menu_id: 'MMG0010',
      url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/ERP_MMG0010",
      s_array: [
        { name: '제품명', type: 'text', column: 'PROD_NM' },
        { name: '재고년월', type: 'month', column: ['STOCK_YM_ST','STOCK_YM_ED'], fromto_at: true, difdt: 250},
        { name: 'BOM구분', type: 'list', column: 'BOM_CD', options: ['전체','A1','E1'], all_at: 'Y' },
      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '완제품 재고 현황',
      g_array: [
        { title: '제품명', field: 'PROD_NM', width: 130, visible: true, editable: false, hozAlign: 'center'},
        { title: '재고년월', field: 'STOCK_YM', width: 130, visible: true, editable: false, hozAlign: 'center'},
        { title: 'BOM', field: 'BOM_CD', width: 130, visible: true, editable: false, hozAlign: 'center'},
        { title: '이월 NET', field: 'PSTNET_QT', width: 130, visible: true, editable: false, hozAlign: 'center'},
        { title: '이월 3_600', field: 'PST36_QT', width: 180, visible: true, editable: false, hozAlign: 'center' },
        { title: '이월수량', field: 'PSQTY_QT', width: 130, visible: true, editable: false, hozAlign: 'center' },
        { title: '정상입고 NET', field: 'PINNET_QT', width: 140, visible: true, editable: false, hozAlign: 'center' },
        { title: '정상입고 3_600', field: 'PIN36_QT', width: 180, visible: true, editable: false, hozAlign: 'center' },
        { title: '정상입고수량', field: 'PINQTY_QT', width: 140, visible: true, editable: false, hozAlign: 'center' },
        { title: '정상출고 NET', field: 'POUTNET_QT', width: 140, visible: true, editable: false, hozAlign: 'center' },
        { title: '정상출고 3_600', field: 'POUT36_QT', width: 180, visible: true, editable: false, hozAlign: 'center' },
        { title: '정상출고수량', field: 'POUTQTY_QT', width: 140, visible: true, editable: false, hozAlign: 'center' },
        { title: '재고조정 NET', field: 'ASTNET_QT', width: 140, visible: true, editable: false, hozAlign: 'center' },
        { title: '재고조정 3_600', field: 'AST36_QT', width: 180, visible: true, editable: false, hozAlign: 'center' },
        { title: '재고조정수량', field: 'ASTQTY_QT', width: 140, visible: true, editable: false, hozAlign: 'center' },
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