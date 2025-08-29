<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent
            :menu_id="menu_id"
            :grid_columns="grid_columns"
            :grid_title="grid_title"
            :grid_url="grid_url"
            :grid_data="currentGridData"
        />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id"/>
      </template>
      <template #gridComponent>
        <MonoGridComponent
            :grid_id="grid_id"
            :grid_columns="grid_columns"
            :grid_size="grid_size"
            :grid_url="grid_url"
            :grid_title="grid_title"
            :menu_id="menu_id"
            @update:gridData="handleGridDataUpdate"
        />
      </template>
    </S2ViewComponent>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'

import ButtonComponent from '@/components/ButtonComponent.vue'
import SearchComponent from '@/components/SearchComponent.vue'
import S2ViewComponent from '@/components/S2ViewComponent.vue'
import MonoGridComponent from '@/components/MonoGridComponent.vue'
import * as gridcol from '@/assets/js/gridcolumn.js'
import { DateTime } from 'luxon'

const store = useStore()
const route = useRoute()

const s_array = ref([
  { name: '작업일자', type: 'date', fromto_at: true, defval: 'N', column: ['WORK_DT_ST', 'WORK_DT_ED'] },
])

const viewNm = ref('불량정보')
const menu_id = ref('PPB0030')
const currentGridData = ref([])

const grid_id = ref('table1')
const grid_size = ref({ width: '500px' })
const grid_title = ref('불량정보')
const grid_columns = ref([
  { title: '생산처', field: 'OUTER_CD', hozAlign: 'center', width: '120' },
  { title: '기계구분', field: 'MACHINE_KB', hozAlign: 'center', width: '150' },
  { title: '작업일자', field: 'WORK_DT', hozAlign: 'center', width: '150' },
  { title: '작업시간', field: 'WORK_TM', hozAlign: 'center', width: '150' },
  { title: '투입코일', field: 'LOT_NO', hozAlign: 'center', width: '150' },
  { title: '불량코드', field: 'BAD_CD', hozAlign: 'center', width: '150'},
  { title: '불량내역', field: 'BAD_TX', hozAlign: 'center', width: '175' },
  { title: '불량길이(mm)', field: 'LENGTH_QT', hozAlign: 'right', width: '150', formatter: gridcol.AmountFormatter },
  { title: '불량넓이', field: 'SQUARE_QT', hozAlign: 'right', width: '150', formatter: gridcol.AmountFormatter },
  { title: '불량중량', field: 'WEIGHT_QT', hozAlign: 'right', width: '150', formatter: gridcol.AmountFormatter },
])
const grid_url = ref(`http://${store.state.Hostname}:${store.state.CollectGatewayPort}/collect/PP/ERP_PPB0030`);
// const grid_url = ref(`http://localhost:6900/collect/PP/ERP_PPB0030`);

function handleGridDataUpdate (val) {
  currentGridData.value = val
}
const edDate = DateTime.now().toFormat('yyyy-MM-dd');
const stDate = DateTime.now().minus({days: 7}).toFormat('yyyy-MM-dd');
onMounted(() => {
  store.dispatch('logSave', route.name)

  store.commit('setSearchData', {
    ...store.state.searchData,
    'PPB0030': {
      'WORK_DT_ST': stDate,
      'WORK_DT_ED': edDate,
    }
  })
})
</script>