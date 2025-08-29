<script setup>
import {ref, reactive, onMounted} from 'vue';
import {useStore} from 'vuex';
import {useRoute} from 'vue-router';
import ButtonComponent from '@/components/ButtonComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S1ViewComponent from '@/components/S1ViewComponent.vue';
// import * as gridcol from '@/assets/js/gridcolumn.js';
import {DateTime} from 'luxon';

// 스토어/라우터
const store = useStore();
const route = useRoute();

// 반응형 데이터
const viewNm = ref('협력사 자재 수급 모니터링');
const menu_id = ref('MSB0020');
const grid_id = ref('table1');
const grid_size = reactive({width: '500px'});
const grid_title = ref('협력사 자재 수급 현황');
const grid_url = ref(`http://${store.state.Hostname}:${store.state.CollectGatewayPort}/collect/MS/MSB0020`);
//const grid_url = ref(`http://localhost:${store.state.CollectGatewayPort}/collect/MS/MSB0020`);
const s_array = ref([
  {name: '협력사명', type: 'text', column: 'CMPNY_NM'},
  {name: '생산계획월', type: 'month', column: 'PLAN_YM'},
]);
const grid_columns = ref([
  {
    title: '년월',
    field: 'CUR_YM',
    hozAlign: 'center',
    width: '120',
    frozen: true,
    visible: false,
    formatter: function(cell) {
      const cTable = cell.getTable();
      let rValue = window.luxon.DateTime.fromFormat(cell.getValue(), 'yyyy-MM').endOf('month').toFormat('dd');
      if (rValue === 28) {
        cTable.hideColumn('PLAN_29');
        cTable.hideColumn('PLAN_30');
        cTable.hideColumn('PLAN_31');
      }
      if (rValue === 29) {
        cTable.showColumn('PLAN_29');
        cTable.hideColumn('PLAN_30');
        cTable.hideColumn('PLAN_31');
      }
      if (rValue === 30) {
        cTable.showColumn('PLAN_29');
        cTable.showColumn('PLAN_30');
        cTable.hideColumn('PLAN_31');
      }
      if (rValue === 31) {
        cTable.showColumn('PLAN_29');
        cTable.showColumn('PLAN_30');
        cTable.showColumn('PLAN_31');
      }
    },
  },
  {title: '협력사명', field: 'CMPNY_NM', hozAlign: 'center', width: '150', frozen: true},
  {title: '자재코드', field: 'MTRIL_CODE', hozAlign: 'center', width: '175', frozen: true},
  {title: '자재명', field: 'MTRIL_NM', hozAlign: 'left', width: '225', frozen: true},
  {title: '구분', field: 'SE', hozAlign: 'left', width: '175', frozen: true, formatter: seFormatter},
  {
    title: '수량합계',
    field: 'TOTAL_PLAN_QY',
    hozAlign: 'right',
    width: '120',
    frozen: true,
    // formatter: gridcol.AmountFormatter,
    formatter: commaFormatter,
  },
  {
    title: '생산계획일자', field: 'PLAN_DE', hozAlign: 'center',
    columns: [
      {title: '1일', field: 'DAY_01', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '2일', field: 'DAY_02', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '3일', field: 'DAY_03', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '4일', field: 'DAY_04', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '5일', field: 'DAY_05', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '6일', field: 'DAY_06', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '7일', field: 'DAY_07', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '8일', field: 'DAY_08', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '9일', field: 'DAY_09', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '10일', field: 'DAY_10', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '11일', field: 'DAY_11', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '12일', field: 'DAY_12', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '13일', field: 'DAY_13', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '14일', field: 'DAY_14', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '15일', field: 'DAY_15', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '16일', field: 'DAY_16', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '17일', field: 'DAY_17', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '18일', field: 'DAY_18', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '19일', field: 'DAY_19', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '20일', field: 'DAY_20', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '21일', field: 'DAY_21', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '22일', field: 'DAY_22', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '23일', field: 'DAY_23', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '24일', field: 'DAY_24', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '25일', field: 'DAY_25', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '26일', field: 'DAY_26', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '27일', field: 'DAY_27', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '28일', field: 'DAY_28', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '29일', field: 'DAY_29', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '30일', field: 'DAY_30', hozAlign: 'right', width: '80', formatter: commaFormatter},
      {title: '31일', field: 'DAY_31', hozAlign: 'right', width: '80', formatter: commaFormatter},
    ],
  },
]);

const currentGridData = ref([]);

function commaFormatter(cell) {
  var cValue = cell.getValue();
  let chValue = 0;
  if (cValue !== null && cValue !== undefined && cValue !== '') {
    chValue = cValue.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  } else {
    chValue = 0;
  }
  const SE = cell.getRow().getData().SE;
  if (SE === '결품예상') return `<span style="color:red;">${chValue}</span>`;
  if (SE === '업체납품계획') return `<span style="color:blue;">${chValue}</span>`;
  return chValue;
}

function seFormatter(cell) {
  const SE = cell.getRow().getData().SE;
  if (SE === '결품예상') return `<span style="color:red;">${cell.getValue() || ''}</span>`;
  if (SE === '업체납품계획') return `<span style="color:blue;">${cell.getValue() || ''}</span>`;
  return cell.getValue() || '';
}

// gridData 업데이트(자식에서 emit 받는 핸들러)
function handleGridDataUpdate(newData) {
  currentGridData.value = newData;
  // 필요하면 store에 저장도 가능:
  // store.commit('setGridData', newData)
}

// mounted 훅
onMounted(() => {
  store.dispatch('logSave', route.name);

  // store.dispatch('logSave', route.name)
  const edDate = DateTime.now().toFormat('yyyy-MM');

  // 날짜검색 초기화
  store.commit('setSearchData', {
    ...store.state.searchData,
    'MSB0020': {
      'CMPNY_NM': '',
      'PLAN_YM': edDate,
    },
  });
});
</script>

<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent
            :menu_id="menu_id"
            :grid_columns="grid_columns"
            :grid_title="grid_title"
            :grid_url="grid_url"
            :grid_data="currentGridData"
            :search_data="$store.state.searchData[menu_id]"
        />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id"/>
      </template>
      <template #gridComponent>
        <MonoGridComponent
            :grid_id="grid_id"
            :grid_size="grid_size"
            :grid_title="grid_title"
            :grid_url="grid_url"
            :grid_columns="grid_columns"
            :menu_id="menu_id"
            @update:gridData="handleGridDataUpdate"
        />
      </template>
    </S1ViewComponent>
  </div>
</template>