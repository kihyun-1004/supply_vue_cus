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
  import {DateTime} from "luxon";
  // import * as gridcol from '@/assets/js/gridcolumn.js';
  // import * as commonjs from '@/assets/js/common.js';

  export default {
    components: {
      ButtonComponent,
      MonoGridComponent,
      SearchComponent,
      S1ViewComponent
    }, 
    mounted() {
      this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
      const edDate = DateTime.now().toFormat('yyyy');
      const stDate = DateTime.now().minus({year: 5}).toFormat('yyyy');

      // 날짜검색 초기화
      this.$store.commit('setSearchData', {
        ...this.$store.state.searchData,
        'EVA0020': {
          'EXHST_Y_ST': stDate,
          'EXHST_Y_ED': edDate
        }
      })
    },
    data() {
      return {
        viewNm: '탄소배출량정보',
        menu_id: 'EVA0020',
        // url: "http://" + "localhost:" + this.$store.state.CollectGatewayPort + "/collect/EV/ERP_EVA0020",
        url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/EV/ERP_EVA0020",
        s_array: [
          { name: '배출년도', type: 'year', fromto_at:true, column: ['EXHST_Y_ST', 'EXHST_Y_ED'], options: [] },
        ],
        grid_id: 'table1',
        grid_size: { width: '500px' },
        grid_title: '탄소배출량 목록',
        g_array: [
            { title: '배출년도', field: 'EXHST_Y', width: 120, visible: true, editable: false, hozAlign: 'center' , frozen: true, },
            { title: '배출구분', field: 'EXHST_SE', width: 120, visible: true, editable: false, hozAlign: 'center' , frozen: true, },
            { title: '배출단위', field: 'UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' , frozen: true, },
            {
              title: '1월', field: 'C_1', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '2월', field: 'C_2', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '3월', field: 'C_3', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '4월', field: 'C_4', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '5월', field: 'C_5', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '6월', field: 'C_6', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '7월', field: 'C_7', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '8월', field: 'C_8', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '9월', field: 'C_9', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '10월', field: 'C_10', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '11월', field: 'C_11', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '12월', field: 'C_12', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            {
              title: '소계', field: 'C_S', width: 120, visible: true, editable: false, hozAlign: 'center' , 
            },
            { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' , },
        ],
        currentGridData: []
      }
    },
    methods: {
      // async setComm() {
      //   const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["MTRIL_TY", "PURCHS_UNIT", "UNTPC_SE"])
      //   return new Promise((resolve) => {
      //     resolve(retdata)
      //     console.log(retdata)
      //     this.$store.commit("setFM", retdata)
      //   })
      // },
      handleGridDataUpdate(val) {
        this.currentGridData = val;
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