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
  import {DateTime} from "luxon";
  // import * as gridcol from '@/assets/js/gridcolumn.js';
  // import * as commonjs from '@/assets/js/common.js';

const commaFormatter = (cell) => {
  const v = cell.getValue();
  if (v == null || v === '') return '-';                // 값 없으면 '-'
  const n = Number(String(v).replace(/,/g, ''));        // 혹시 문자열이면 콤마 제거 후 숫자화
  return Number.isFinite(n) ? n.toLocaleString('ko-KR') : '-';
};


  export default {
    components: {
      ButtonComponent,
      MonoGridComponent,
      SearchComponent,
      S1ViewComponent
    },
    mounted() {
      this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
      const edDate = DateTime.now().toFormat('yyyy');
      const stDate = DateTime.now().minus({year: 5}).toFormat('yyyy');

      // 날짜검색 초기화
      this.$store.commit('setSearchData', {
        ...this.$store.state.searchData,
        'EVA0010': {
          'USE_Y_ST': stDate,
          'USE_Y_ED': edDate
        }
      })
    },
    data() {
      return {
        viewNm: '에너지사용량정보',
        menu_id: 'EVA0010',
        // url: "http://" + "localhost:" + this.$store.state.CollectGatewayPort + "/collect/EV/ERP_EVA0010",
        url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/EV/ERP_EVA0010",
        // url: "http://localhost:6900/collect/EV/ERP_EVA0010",
        s_array: [
          { name: '에너지사용년도', type: 'year', fromto_at:true, difdt: 5,period: 7, column: ['USE_Y_ST', 'USE_Y_ED'], options: [] },
        ],
        grid_id: 'table1',
        grid_size: { width: '500px' },
        grid_title: '에너지사용량 목록',
        g_array: [
            { title: '사용년도', field: 'USE_Y', width: 120, visible: true, editable: false, hozAlign: 'center' , frozen: true, },
            { title: '에너지구분', field: 'ENERGY_SE', width: 120, visible: true, editable: false, hozAlign: 'center' , frozen: true, },
            { title: '에너지원명', field: 'ENERGY_NM', width: 120, visible: true, editable: false, hozAlign: 'center' , frozen: true, },
            { title: '에너지단위', field: 'UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' , frozen: true,  },
            {
              title: '1월', columns: [
                { title: '계획', field: 'PL_1', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_1', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '2월', columns: [
                { title: '계획', field: 'PL_2', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_2', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '3월', columns: [
                { title: '계획', field: 'PL_3', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_3', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '4월', columns: [
                { title: '계획', field: 'PL_4', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_4', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '5월', columns: [
                { title: '계획', field: 'PL_5', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_5', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '6월', columns: [
                { title: '계획', field: 'PL_6', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_6', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '7월', columns: [
                { title: '계획', field: 'PL_7', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_7', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '8월', columns: [
                { title: '계획', field: 'PL_8', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_8', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '9월', columns: [
                { title: '계획', field: 'PL_9', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_9', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '10월', columns: [
                { title: '계획', field: 'PL_10', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_10', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '11월', columns: [
                { title: '계획', field: 'PL_11', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_11', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '12월', columns: [
                { title: '계획', field: 'PL_12', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_12', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            {
              title: '소계', columns: [
                { title: '계획', field: 'PL_S', width: 120, visible: true, editable: false, hozAlign: 'center',  },
                { title: '실적', field: 'PE_S', width: 120, visible: true, editable: false, hozAlign: 'center', formatter: commaFormatter },
              ]
            },
            { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' },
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

  <style>
  .tbtb{
    width: 100%;
    border-collapse: collapse;
  }

  .tr-top{
    border-bottom: 1px solid #f1f1f1;
  }
</style>