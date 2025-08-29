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
  import { DateFormatter } from '@/assets/js/gridcolumn.js';
  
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
        viewNm: '구매요청정보(POR)',
        menu_id: 'MMB0010',
        url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MMB0010",
        s_array: [
            { name: '구매요청번호', type: 'text', column: 'PURCHS_REQUST_NO' },
            { name: '프로젝트명', type: 'text', column: 'PRJCT_NM' },
            { name: '거래처명', type: 'text', column: 'CMPNY_NM' },
            { name: '자재명', type: 'text', column: 'MTRIL_NM' },
            { name: '구매요청일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['PURCHS_REQUST_DE_ST', 'PURCHS_REQUST_DE_ED'] },
            { name: '납기요청일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['DEDT_REQUST_DE_ST', 'DEDT_REQUST_DE_ED'] },
            { name: '입고요청일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['WRHOUSNG_DEMAND_DE_ST', 'WRHOUSNG_DEMAND_DE_ED'] }, 
        ],
        grid_id: 'table1',
        grid_size: { width: '500px' },
        grid_title: '구매 요청 목록',
        g_array: [
            { title: '구매요청번호', field: 'PURCHS_REQUST_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
            { title: '프로젝트번호', field: 'PRJCT_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
            { title: '프로젝트명', field: 'PRJCT_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
            { title: '거래처ID', field: 'BCNC_ID', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
            { title: '거래처명', field: 'CMPNY_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
            { title: '자재코드', field: 'MTRIL_CODE', width: 175, visible: true, editable: false, hozAlign: 'center', },
            { title: '자재명', field: 'MTRIL_NM', width: 255, visible: true, editable: false, hozAlign: 'center', },
            { title: '단위', field: 'UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
            { title: '구매요청수량', field: 'QY', width: 120, visible: true, editable: false, hozAlign: 'center' },
            { title: '구매요청일', field: 'PURCHS_REQUST_DE', width: 120, visible: true, editable: false, hozAlign: 'center' ,formatter: DateFormatter  },
            { title: '구매확정일', field: 'PURCHS_DCSN_DE', width: 120, visible: true, editable: false, hozAlign: 'center' ,formatter: DateFormatter},
            { title: '납기요청일', field: 'DEDT_REQUST_DE', width: 120, visible: true, editable: false, hozAlign: 'center' ,formatter: DateFormatter},
            { title: '입고요청일', field: 'WRHOUSNG_DEMAND_DE', width: 120, visible: true, editable: false, hozAlign: 'center' ,formatter: DateFormatter},
            { title: '첨부파일', field: 'GROUP_FILE_ID', width: 120, visible: true, editable: false, hozAlign: 'center' },
            { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' }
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