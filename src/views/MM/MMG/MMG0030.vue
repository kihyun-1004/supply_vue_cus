<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent
            :menu_id="menu_id"
            :grid_columns="g_array"
            :grid_title="grid_title"
            :grid_url="url"
            :grid_data="currentGridData"
        />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
      </template>
      <template #gridComponent>
        <MonoGridComponent
            :grid_id="grid_id"
            :grid_columns="g_array"
            :grid_size="grid_size"
            :grid_url="url"
            :grid_title="grid_title"
            :menu_id="menu_id"
            @update:gridData="handleGridDataUpdate"
        />
      </template>
    </S1ViewComponent>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useStore } from 'vuex'
import { useRoute } from 'vue-router'

import ButtonComponent from '@/components/ButtonComponent.vue'
import MonoGridComponent from '@/components/MonoGridComponent.vue'
import SearchComponent from '@/components/SearchComponent.vue'
import S1ViewComponent from '@/components/S1ViewComponent.vue'

const store = useStore()
const route = useRoute()
// const router = useRouter() // 필요하면 사용

const viewNm = ref('자재재고정보')
const menu_id = ref('MMG0030')

const url = ref(`http://${store.state.Hostname}:${store.state.CollectGatewayPort}/collect/MM/ERP_MMG0030`)
// const url = ref('http://127.0.0.1:6900/collect/MM/ERP_MMG0030')

const s_array = ref([
  { name: '자재코드', type: 'text', column: 'ITEM_CD' },
  {
    name: '자재분류', type: 'list', column: 'MAT_GB',
    options: [
      { value: '', label: '전체' },
      { value: '본드류', label: '본드류' },
      { value: '기타자재', label: '기타자재' },
      { value: '암면류', label: '암면류' },
      { value: 'LAMINA류', label: 'LAMINA류' },
      { value: '필름류', label: '필름류' },
    ]
  },
  { name: '배출년도', type: 'year', column: 'STOCK_DT', options: [] },
])

const grid_id = ref('table1')
const grid_size = ref({ width: '500px' })
const grid_title = ref('자재 재고 목록')
const g_array = ref([
  {
    title: '재고년도',
    field: 'STOCK_DT',
    width: 200,
    visible: true,
    editable: false,
    hozAlign: 'center',
    vertAlign: 'middle',
  },
  { title: '자재분류', field: 'MAT_GB', width: 200, visible: true, editable: false, hozAlign: 'center' },
  { title: '생산처', field: 'OUTER_CD', width: 200, visible: true, editable: false, hozAlign: 'center' },
  { title: '자재코드', field: 'ITEM_CD', width: 200, visible: true, editable: false, hozAlign: 'center' },
  {
    title: '수량', columns: [
      { title: '입고', field: 'INPUT_QT', width: 170, visible: true, editable: false, hozAlign: 'right' },
      { title: '출고', field: 'OUTPUT_QT', width: 170, visible: true, editable: false, hozAlign: 'right' },
      { title: '재고', field: 'STOCK_QT', width: 170, visible: true, editable: false, hozAlign: 'right' },
    ]
  },
  { title: '비고', field: 'REMARK_TX', width: 300, visible: true, editable: false, hozAlign: 'center' },
])

const currentGridData = ref([])

function handleGridDataUpdate(val) {
  currentGridData.value = val
}

onMounted(() => {
  store.dispatch('logSave', route.name)
  // s_array 옵션 길이 확인 등 추가 로직 필요시 아래 사용
  // console.log(s_array.value[1].options.length)

  store.commit('setSearchData', {
    ...store.state.searchData,
    'MMG0030': {
      'ITEM_CD': '',
      'MAT_GB': '',
      'STOCK_DT': '2020',
    }
  })
})
</script>
