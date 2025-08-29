<script setup>

import S2ViewComponent from '@/components/S2ViewComponent.vue'
import ButtonComponent from '@/components/ButtonComponent.vue'
import SearchComponent from '@/components/SearchComponent.vue'
import HDGridComponent from '@/components/HDGridComponent.vue'
import { ref } from 'vue'

const viewNm = ref('TEST0001')
const searchArray = ref([])
const menuId = ref('MMC0010')
const isRow = ref(true)
const grids = ref([
  [
    {
      sn: 1,
      hor: 'h211',
      ver: 'wp100',
      grid_id: 'table1of2',
    },
  ],
])

const handleGridDataUpdate = (val) => {
  console.log(val)
}
</script>

<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menuId"/>
      </template>
      <template #searchComponent>
        <SearchComponent
            :dataArray="searchArray"
            :menu_id="menuId"
        />
      </template>
      <template #gridComponent>
        <HDGridComponent
            :menu_id="menuId"
            :detail_grids="grids"
            :is_row="isRow"
            @update:gridData="handleGridDataUpdate"
        />
      </template>
    </S2ViewComponent>
  </div>
</template>

<style scoped>

</style>