<template>
    <div>
      <S1ViewComponent :viewNm="viewNm">
        <template #buttonComponent>
          <ButtonComponent :menu_id="menu_id" :grid_url="url" :grid_columns="g_array" :grid_title="grid_title"/>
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
          />
        </template>
      </S1ViewComponent>
    </div>
  </template>
  
  <script>
  import ButtonComponent from '@/components/ButtonComponent.vue';
  import MonoGridComponent from '@/components/MonoGridComponent.vue';
  import SearchComponent from '@/components/SearchComponent.vue';
  import S1ViewComponent from '@/components/S1ViewComponent.vue';
  
  export default {
    components: {
      ButtonComponent,
      MonoGridComponent,
      SearchComponent,
      S1ViewComponent
    },
    data() {
      return {
        viewNm: '설비가동현황',
        menu_id: 'MSE0020',
        grid_title: '설비가동현황',
        grid_size: { width: '100%' },
        grid_id: 'table1',
        url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MS/MSE0020",
        s_array: [
          { name: '조회일자', type: 'date', defval: 'Y', fromto_at: true, difdt: 1, column: ['START_DATE', 'END_DATE'] },
          { name: '설비명', type: 'text', column: 'EQP_NM' },
        ],
      }
    },
    computed: {
      g_array() {
        return [
          { title: '가동일자', field: 'OPR_DE', width: 100, hozAlign: 'center', frozen: true },
          { title: '설비명', field: 'EQP_NM', width: 120, hozAlign: 'center', frozen: true },
          { title: '가동시간', field: 'OPR_TM', width: 100, hozAlign: 'right' },
          { title: '비가동시간', field: 'NON_OPR_TM', width: 100, hozAlign: 'right' },
          // 동적 컬럼은 MonoGridComponent에서 setColumns로 처리
          { title: '가동률', field: 'OPR_RATE', width: 80, hozAlign: 'right' },
          { title: '비가동률', field: 'NON_OPR_RATE', width: 80, hozAlign: 'right' }
        ];
      }
    }
  }
  </script>