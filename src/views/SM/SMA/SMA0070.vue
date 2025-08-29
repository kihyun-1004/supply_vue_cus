<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id"/>
      </template>
      <template #searchComponent>
        <!-- 필요하면 검색 컴포넌트 추가 -->
      </template>
      <template #gridComponent>
        <S3TreeGridComponent
            :grid_id="grid_id"
            :grid_columns="g_array"
            :grid_size="grid_size"
            :grid_pk="grid_pk"
            :grid_url="grid_url"
            :grid_title="grid_title"
            :menu_id="menu_id"
            :grid_getcol="grid_getcol"
            :grid_defval="grid_defval"
            :tree_title="treelist_title"
            :tree_url="tree_url"
            :area_size="area_size"
            :tree_searchcol="tree_searchcol"
        />
      </template>
    </S2ViewComponent>
  </div>
</template>

<script setup>
import {ref, onMounted} from 'vue';
import {useStore} from 'vuex';
import {useRoute} from 'vue-router';
import ButtonComponent from '@/components/ButtonComponent.vue';
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';
import * as commonjs from '@/assets/js/common.js';
import S3TreeGridComponent from '@/components/S3TreeGridComponent.vue';

// ==== 변수 선언 ==== //
const store = useStore();
const route = useRoute();

const viewNm = ref('화면목록 관리');
const grid_defval = ref({CODE: 'UPPER_MENU_ID', NAME: 'UPPER_MENU_ID_NM'});
const grid_getcol = ref('TARGET_GRP_ID'); // MENU_ID
const tree_searchcol = ref('MENU_NM');
const menu_id = ref('SMA0070');
const area_size = ref('wp30');
const treelist_title = ref('프로그램 목록');
const grid_id = ref('table1of1');
const grid_size = ref({width: '500px'});

const grid_url = ref(`http://${store.state.Hostname}:${store.state.SupplyGatewayPort}/common/SMA0070_Q`);
const tree_url = ref(`http://${store.state.Hostname}:${store.state.SupplyGatewayPort}/common/SMA0020`);
// const grid_url = ref(`http://127.0.0.1:8000/common/SMA0070_Q`);
// const tree_url = ref(`http://127.0.0.1:8000/common/SMA0020`);

const grid_title = ref('항목 정보');
const grid_pk = ref(['SEQ']);

const g_array = ref([
  {
    field: 'row', width: 50, formatter: 'rowSelection', titleFormatter: 'rowSelection',
    hozAlign: 'center', headerSort: false, frozen: true,
  },
  {title: 'STAT', field: 'STAT', visible: false, frozen: true},
  {title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true},
  {title: 'SEQ', field: 'SEQ', visible: false, frozen: true},
  {title: 'TARGET_GRP_ID', field: 'TARGET_GRP_ID', visible: false, frozen: true},
  {
    title: '메뉴ID', width: 120, field: 'MENU_ID',
    editable: gridcol.reteditable,
    hozAlign: 'center', frozen: true,
  },
  {
    title: '메뉴명', width: 200, field: 'MENU_NM', hozAlign: 'center',
    frozen: true,
  },
  {
    title: '논리컬럼명', width: 120, field: 'LOG_COL_NM', editable: false,
    hozAlign: 'center',
  },
  {
    title: '물리컬럼명', width: 200, field: 'PHY_COL_NM', editable: false,
    hozAlign: 'center',
  },
  {
    title: '사용여부', width: 120, field: 'USE_AT', editor: 'list', hozAlign: 'center',
    formatter: gridcol.showcboText,
  },
]);

// ==== 함수/메서드 ==== //
function setGridFocus() {
  store.dispatch('updateFG', grid_id.value);
}

async function setComm() {
  const retdata = await commonjs.setformatter(route.params.cmpny_id, ['USE_AT', 'MENU_SE']);
  store.commit('setFM', retdata);
  return retdata;
}

// function setPagevali(cell) {
//   const rowData = cell.getRow().getData();
//   const field = cell.getColumn().getField();
//   if (rowData.STAT == 'I') {
//     if (rowData.MENU_SE == 'M') {
//       if (['MENU_ID', 'MENU_NM', 'SN'].includes(field)) {
//         return cell.getValue() != undefined && cell.getValue() != null;
//       }
//       return true;
//     } else if (rowData.MENU_SE == 'P') {
//       if (
//           ['MENU_ID', 'MENU_NM', 'UPPER_MENU_ID', 'SCRIN_ID', 'SCRIN_COURS', 'USE_AT', 'SN'].includes(field)
//       ) {
//         return cell.getValue() != undefined && cell.getValue() != null;
//       }
//       return true;
//     } else {
//       return false;
//     }
//   } else {
//     return true;
//   }
// }

// ==== 라이프사이클 ==== //
onMounted(() => {
  setGridFocus();
  setComm();
  store.dispatch('logSave', route.name);
});
</script>