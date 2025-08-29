<script setup>
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import {useStore} from 'vuex';
import {useRoute} from 'vue-router';
import {onMounted} from 'vue';
import {DateTime} from 'luxon';
import * as gridcol from '@/assets/js/gridcolumn.js';

// Vuex, Router
const store = useStore();
// const router = useRouter();
const route = useRoute();

const cmpny_id = route.params.cmpny_id;
console.log(cmpny_id);
const viewNm = '자재진행현황';
const menu_id = 'MSB0010';
const url = 'http://' + store.state.Hostname + ':' + store.state.CollectGatewayPort + '/collect/MS/MSB0010';
// const url = 'http://localhost:' + store.state.CollectGatewayPort + '/collect/MS/MSB0010';

const s_array = [
  { name: '프로젝트명', type: 'text', column: 'PRJCT_NM' },
  { name: '발주업체', type: 'text', column: 'CMPNY_NM' },
  { name: '자재명', type: 'text', column: 'MTRIL_NM' },
  { name: '발주일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['ORDER_DE_ST', 'ORDER_DE_ED'] },
  { name: '입고예정일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['WRHOUSNG_PREARNGE_DE_ST', 'WRHOUSNG_PREARNGE_DE_ED'] },
];
const grid_id = 'table1';
const grid_size = {width: '500px'};
const grid_title = '프로젝트 현황';
const g_array = [
  { title: '프로젝트번호', width: 150, field: 'PRJCT_NO', hozAlign: 'center' },
  { title: '프로젝트명', width: 200, field: 'PRJCT_NM', hozAlign: 'left' },
  { title: '발주일', width: 200, field: 'ORDER_DE', hozAlign: 'center' },
  { title: '발주업체', width: 200, field: 'CMPNY_NM', hozAlign: 'center' },
  { title: '발주번호', width: 200, field: 'ORDER_NO', hozAlign: 'center' },
  { title: '자재코드', width: 120, field: 'MTRIL_ID', hozAlign: 'center' },
  { title: '자재명', width: 200, field: 'MTRIL_NM', hozAlign: 'left' },
  { title: '발주수량', width: 120, field: 'ORDER_QTY', hozAlign: 'right' },
  { title: '입고수량', width: 120, field: 'WRHOUSNG_QTY', hozAlign: 'right' },
  { title: '입고예정일', width: 200, field: 'WRHOUSNG_PREARNGE_DE', hozAlign: 'center' },
  {//create column group
    title:'수량', hozAlign: 'center',
      columns:[
      {title:"발주", field:"ORDER_QY", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter },
      {title:"생산", field:"PRDCTN_QY", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter },
      {title:"입고", field:"WRHOUSNG_QY", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter },
      {title:"미입고", field:"", width: 120, visible: true, hozAlign: 'right', formatter:gridcol.AmountFormatter },
      ],
  },
  { title: '진행률(%)', width: 120, field: "PROGRS_RT", hozAlign: "center" },
];

onMounted(() => {
  // vue-router v4: currentRoute.value.name
  // store.dispatch('logSave', route.name)
  const edDate = DateTime.now().toFormat('yyyy-MM-dd');
  const stDate = DateTime.now().minus({days: 7}).toFormat('yyyy-MM-dd');

  // 날짜검색 초기화
  store.commit('setSearchData', {
    ...store.state.searchData,
    'MSB0010': {
      'PRJCT_NM': '',
      'CMPNY_NM': '',
      'MTRIL_NM': '',
      'ORDER_DE_ST': stDate,
      'ORDER_DE_ED': edDate,
      'WRHOUSNG_PREARNGE_DE_ST': stDate,
      'WRHOUSNG_PREARNGE_DE_ED': edDate
    }
  })
})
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