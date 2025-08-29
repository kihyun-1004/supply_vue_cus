<script setup>
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import {useStore} from 'vuex';
import {useRoute} from 'vue-router';
import {onMounted} from 'vue';
import {DateTime} from 'luxon';

// Vuex, Router
const store = useStore();
// const router = useRouter();
const route = useRoute();

const cmpny_id = route.params.cmpny_id;
console.log(cmpny_id);
const viewNm = '프로젝트 모니터링';
const menu_id = 'MSA0010';
const url = 'http://' + store.state.Hostname + ':' + store.state.CollectGatewayPort + '/collect/MS/MSA0010';
// const url = 'http://localhost:' + store.state.CollectGatewayPort + '/collect/MS/MSA0010';

const s_array = [
  {name: '프로젝트명', type: 'text', column: 'PRJCT_NM'},
  {name: '거래처', type: 'text', column: 'BCNC_ID'},
  {
    name: '수주상태', type: 'list', column: 'RCVORD_STTUS',
    options: [],
    all_at: 'Y',
  },
  {
    name: '계약일', type: 'date',
    fromto_at: true, difdt: 7, defval: 'N', period: 7,
    column: ['CNTRCT_DE_ST', 'CNTRCT_DE_ED'],
  },
];
const grid_id = 'table1';
const grid_size = {width: '500px'};
const grid_title = '프로젝트 현황';
const g_array = [
  {title: '프로젝트', field: 'PRJCT_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '프로젝트명', field: 'PRJCT_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '거래처', field: 'BCNC_ID', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '수주상태', field: 'RCVORD_STTUS', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '계약일', field: 'CNTRCT_DE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '납기예정일', field: 'DEDT_PREARNGE_DE', width: 120, visible: true, editable: false, hozAlign: 'center'},
  {title: '납기일', field: 'DEDT_DE', width: 120, visible: true, editable: false, hozAlign: 'center'},
  {title: '계약금액(원화)', field: 'WON_AMOUNT', width: 120, visible: true, editable: false, hozAlign: 'right'},
  {title: '발주상태', field: 'ORDER_STTUS', width: 120, visible: true, editable: false, hozAlign: 'center'},
  {title: '작업지시상태', field: 'OPERT_DRCT_STTUS', width: 120, visible: true, editable: false, hozAlign: 'center'},
  {title: '출하상태', field: 'SHIPMNT_STTUS', width: 120, visible: true, editable: false, hozAlign: 'center'},
  {title: '담당부서명', field: 'CHRG_DEPT_NM', width: 120, visible: true, editable: false, hozAlign: 'center'},
  {title: '담당자', field: 'CHARGER_NM', width: 120, visible: true, editable: false, hozAlign: 'center'},
];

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