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
//import * as commonjs from '@/assets/js/common.js';
//import * as gridcol from '@/assets/js/gridcolumn.js';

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
      viewNm: '점검계획일정',
      menu_id: 'EMA0010',
       url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/EM/EMA0010",
      // url: "http://localhost:7301/collect/EM/EMA0010",
      s_array: [
        { name: '계획일자', type: 'date', defval: 'Y', fromto_at:true, difdt: 1, column: ['START_DATE', 'END_DATE'] },
        { name: '설비명', type: 'text', column: 'EQP_NM' },
        { name: '작업내용', type: 'text', column: 'PLAN_OPERT_CN' },
        { name: '작업조직', type: 'text', column: 'CHRG_DEPT_NM' },
      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '점검계획 목록',
      g_array: [
        { title: '계획일자', field: 'PLAN_DE', width: 140, hozAlign: 'center', frozen: true },
        { title: '설비번호', field: 'EQP_NO', width: 150, hozAlign: 'center', frozen: true },
        { title: '설비명', field: 'EQP_NM', width: 250, hozAlign: 'left' },
        { title: '작업활동', field: 'OPERT_ACT', width: 180, hozAlign: 'left' },
        { title: '작업내용', field: 'PLAN_OPERT_CN', width: 180, hozAlign: 'left' },
        { title: '점검계획시간', field: 'result', width: 250, hozAlign: 'center',  },
        //{ title: '점검계획시간', field: 'PLAN_COMPT_TIME', width: 250, hozAlign: 'right', formatter: gridcol.DateFormatter },
        { title: '계획공수', field: 'PLAN_MH', width: 120, hozAlign: 'center' },
        { title: '작업조직', field: 'CHRG_DEPT_NM', width: 120, hozAlign: 'center' },
        { title: '비고', field: 'RM', width: 200, hozAlign: 'left' }
      ],
      currentGridData: []
    }
  },
  methods: {
    handleGridDataUpdate(val) {
      this.currentGridData = val;
    }
  }
}
</script>