<script setup>
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import {useStore} from 'vuex';
import {useRoute} from 'vue-router';
//import {onMounted} from 'vue';
//import {DateTime} from 'luxon';
import * as gridcol from '@/assets/js/gridcolumn.js';

// Vuex, Router
const store = useStore();
// const router = useRouter();
const route = useRoute();

const cmpny_id = route.params.cmpny_id;
console.log(cmpny_id);
const viewNm = '작업 진행 내역 모니터링';
const menu_id = 'MSC0020';
const url = 'http://' + store.state.Hostname + ':' + store.state.CollectGatewayPort + '/collect/MS/MSC0020';
// const url = 'http://localhost:' + store.state.CollectGatewayPort + '/collect/MS/MSC0020';

const s_array = [
  {name: '공정명', type: 'text', column: 'PROCS_NM'},
  {name: '프로젝트명', type: 'text', column: 'PRJCT_NM'},
  {name: '품목명', type: 'text', column: 'MTRIL_NM'},
];
const grid_id = 'table1';
const grid_size = {width: '500px'};
const grid_title = '작업 진행 내역';
const g_array = [
  {title: '프로젝트명', field: 'PRJCT_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '공정명', field: 'PROCS_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '품목코드', field: 'MTRIL_CODE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '품목명', field: 'MTRIL_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {//create column group
    title:'수량', hozAlign: 'center',
      columns:[
      {title:"계획", field:"PLAN_QY", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter },
      {title:"생산", field:"PRDCTN_QY", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter },
      {title:"불량", field:"BADN_QY", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter },
      ],
  },
  {title: '진행률(%)', field: 'PROGRS_RT', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
];

/*
onMounted(() => {
  // vue-router v4: currentRoute.value.name
  // store.dispatch('logSave', route.name)
  const edDate = DateTime.now().toFormat('yyyy-MM-dd');
  const stDate = DateTime.now().minus({days: 7}).toFormat('yyyy-MM-dd');

  // 날짜검색 초기화
  store.commit('setSearchData', {
    ...store.state.searchData,
    'MSA0010': {
      'PRJCT_NM': '',
      'BCNC_ID': '',
      'RCVORD_STTUS': '',
      'CNTRCT_DE_ST': stDate,
      'CNTRCT_DE_ED': edDate
    }
  })
})
*/
</script>

<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_url="url" :grid_columns="g_array" :grid_title="grid_title"/>
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id"/>
      </template>
      <template #gridComponent>
        <MonoGridComponent :grid_id="grid_id"
                           :grid_columns="g_array"
                           :grid_size="grid_size"
                           :grid_url="url"
                           :grid_title="grid_title"
                           :menu_id="menu_id"/>
      </template>
    </S1ViewComponent>
  </div>
</template>

<style scoped>

</style>