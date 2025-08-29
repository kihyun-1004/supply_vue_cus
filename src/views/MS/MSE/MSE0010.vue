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
const viewNm = '정비 현황 모니터링';
const menu_id = 'MSE0010';
const url = 'http://' + store.state.Hostname + ':' + store.state.CollectGatewayPort + '/collect/MS/MSE0010';
// const url = 'http://localhost:' + store.state.CollectGatewayPort + '/collect/MS/MSE0010';

const s_array = [
{
    name: '정비구분', type: 'list', column: 'DRCT_SE',
    options: [],
    all_at: 'Y',
  },
  {title: '설비명', field: 'EQP_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {
    name: '작업기간', type: 'date',
    fromto_at: true, difdt: 7, defval: 'N', period: 7,
    column: ['OPERT_DE_ST', 'OPERT_DE_ED'],
  },
];
const grid_id = 'table1';
const grid_size = {width: '500px'};
const grid_title = '설비 정비 현황';
const g_array = [
  {title: '작업상태', field: 'OPERT_STTUS', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '정비구분', field: 'DRCT_SE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '설비번호', field: 'EQP_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '설비명', field: 'EQP_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '작업제목', field: 'OPERT_ACT', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '요청일', field: 'PLAN_DE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '요청부서', field: 'CHRG_DEPT_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '요청자', field: 'CHARGER_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '작업기간', field: 'OPERT_DE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '작업부서', field: 'CHRG_DEPT_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '작업자', field: 'CHARGER_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
  {title: '작업내용', field: 'OPERT_CN', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true},
];


onMounted(() => {
  // vue-router v4: currentRoute.value.name
  // store.dispatch('logSave', route.name)
  const edDate = DateTime.now().toFormat('yyyy-MM-dd');
  const stDate = DateTime.now().minus({days: 7}).toFormat('yyyy-MM-dd');

  // 날짜검색 초기화
  store.commit('setSearchData', {
    ...store.state.searchData,
    'MSE0010': {
      'DRCT_SE': '',
      'EQP_NM': '',
      'OPERT_DE_ST': stDate,
      'OPERT_DE_ED': edDate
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