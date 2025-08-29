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
        <MonoGridComponent
          :grid_id="grid_id"
          :grid_columns="g_array"
          :grid_size="grid_size"
          :grid_url="url"
          :grid_title="grid_title"
          :menu_id="menu_id"
          @update:gridData="handleGridDataUpdate" />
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
      viewNm: '도면정보',
      menu_id: 'DMA0010',
      url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/DM/DMA0010",
      //url: "http://127.0.0.1:" + this.$store.state.CollectGatewayPort + "/collect/DM/DMA0010",
      s_array: [
        { name: '도면구분', type: 'list', column: 'DRW_SE', options: [], all_at: 'Y' },
        { name: '도면번호', type: 'text', column: 'DRW_NO' },
        { name: '도면명', type: 'text', column: 'DRW_NM' },
        { name: '설계부서', type: 'list', column: 'DSGN_DEPT_ID', options: [], all_at: 'Y' },
        { name: '설계담당자', type: 'text', column: 'CHARGER_NM' },
      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '도면목록',
      g_array: [
        { title: '도면구분', field: 'DRW_SE', width: 140, hozAlign: 'center', frozen: true },
        { title: '도면번호', field: 'DRW_NO', width: 150, hozAlign: 'center', frozen: true },
        { title: 'REV', field: 'REV', width: 80, hozAlign: 'center', frozen: true },
        { title: '도면명', field: 'DRW_NM', width: 250, hozAlign: 'left', frozen: true },
        { title: '도면종류', field: 'DRW_KND', width: 150, hozAlign: 'center', frozen: true },
        { title: '설계부서명', field: 'DSGN_DEPT_NM', width: 160, hozAlign: 'center' },
        { title: '설계담당자', field: 'CHARGER_NM', width: 160, hozAlign: 'center' },
        { title: 'DECK', field: 'DECK', width: 120, hozAlign: 'left' },
        { title: 'ROOM', field: 'ROOM_REPR', width: 120, hozAlign: 'right' },
        { title: '파일', field: 'GROUP_FILE_ID', width: 160, hozAlign: 'left' },
        {//create column group
          title:'시수(M/H)', hozAlign: 'center',
            columns:[
            {title:"계획", field:"DSGN_PLAN_MH", width: 120, hozAlign: 'right'},
            {title:"실적", field:"DSGN_MH", width: 120, hozAlign: 'right'},
            ],
        },
        {//create column group
          title:"설계착수", hozAlign: 'center',
            columns:[
            {title:"계획", field:"DSGN_PLAN_BEGIN_DE", width: 120, hozAlign: 'center'},
            {title:"실적", field:"DSGN_BEGIN_DE", width: 120, hozAlign: 'center'},
            ],
        },
        {//create column group
          title:"설계완료", visible: true, editable: false, hozAlign: 'center',
            columns:[
            {title:"계획", field:"DSGN_PLAN_END_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            {title:"실적", field:"DSGN_END_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            ],
        },
        {//create column group
          title:"선급승인신청", visible: true, editable: false, hozAlign: 'center',
            columns:[
            {title:"계획", field:"ADVPAY_CNF_PLAN_REQ_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            {title:"실적", field:"ADVPAY_CNF_REQ_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            ],
        },
        {//create column group
          title:"선급승인접수", visible: true, editable: false, hozAlign: 'center',
            columns:[
            {title:"계획", field:"ADVPAY_CNF_PLAN_RET_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            {title:"실적", field:"ADVPAY_CNF_RET_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            ],
        },
        {//create column group
          title:"선주승인신청", visible: true, editable: false, hozAlign: 'center',
            columns:[
            {title:"계획", field:"OWNR_CNF_PLAN_REQ_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            {title:"실적", field:"OWNR_CNF_REQ_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            ],
        },
        {//create column group
          title:"선주승인접수", visible: true, editable: false, hozAlign: 'center',
            columns:[
            {title:"계획", field:"OWNR_CNF_PLAN_RET_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            {title:"실적", field:"OWNR_CNF_RET_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            ],
        },
        {//create column group
          title:"도면출도", visible: true, editable: false, hozAlign: 'center',
            columns:[
            {title:"계획", field:"DRW_PLAN_OUT_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            {title:"실적", field:"DRW_OUT_DE", width: 120, visible: true, editable: false, hozAlign: 'center'},
            ],
        },
        { title: '비고', field: 'RM', width: 200, visible: true, editable: false, hozAlign: 'left' }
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