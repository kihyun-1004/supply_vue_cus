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
      viewNm: '가동정보',
      menu_id: 'EMB0010',
       url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/EM/EMB0010",
      // url: "http://localhost:7301/collect/EM/EMA0010",
      s_array: [
        { name: '가동일자', type: 'date', defval: 'Y', fromto_at:true, difdt: 1, column: ['START_DATE', 'END_DATE'] },
        { name: '설비명', type: 'text', column: 'EQP_NM' },
        { name: '가동여부', type: 'list', column: 'OPR_AT', options: [], all_at: 'Y' },
        { name: '비가동사유', type: 'list', column: 'NON_OPR_PRVONSH', options: [], all_at: 'Y' },
      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '가동목록',
      g_array: [
        { title: '가동일자', field: 'OPR_DE', width: 200, hozAlign: 'center', frozen: true },
        { title: '설비번호', field: 'EQP_NO', width: 150, hozAlign: 'center', frozen: true },
        { title: '설비명', field: 'EQP_NM', width: 250, hozAlign: 'left' },
        { title: '가동여부', field: 'OPR_AT', width: 140, hozAlign: 'center' },
        { title: '시간', field: 'result', width: 210, hozAlign: 'center' },
        { title: '비가동사유', field: 'NON_OPR_PRVONSH', width: 250, hozAlign: 'center',  },
        //{ title: '점검계획시간', field: 'PLAN_COMPT_TIME', width: 250, hozAlign: 'right', formatter: gridcol.DateFormatter },
        { title: '비고', field: 'RM', width: 390, hozAlign: 'left' }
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