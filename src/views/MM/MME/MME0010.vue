<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_url="url" :grid_columns="g_array" :grid_title="grid_title" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
      </template>
      <template #gridComponent>
        <MonoGridComponent :grid_id="grid_id"
                           :grid_columns="g_array"
                           :grid_size="grid_size"
                           :grid_url="url"
                           :grid_title="grid_title"
                           :menu_id="menu_id" />
      </template>
    </S1ViewComponent>
  </div>
</template>
   
<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import * as commonjs from '@/assets/js/common.js';


// 불출요청(의뢰) 정보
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
      viewNm: '불출요청(의뢰)정보',
      menu_id: 'MME0010',
      url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MME0010",
      s_array: [
        { name: '불출요청번호', type: 'text', column: 'RTUN_REQUST_NO' },
        { name: '작업지시번호', type: 'text', column: 'OPERT_DRCT_NO' },
        { name: '공정명', type: 'text', column: 'PROCS_NM' },
        { name: '자재명', type: 'text', column: 'MTRIL_NM' },
        { name: '창고명', type: 'text', column: 'WRHOUS_NM' },
        { name: '요청확인여부', type: 'list', column: 'RTUN_REQUST_CNFIRM_AT', options: [], all_at: 'Y' },
        { name: '불출요청일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['RTUN_REQUST_DE_ST', 'RTUN_REQUST_DE_ED'] },
      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '불출요청(의뢰) 목록',
      g_array: [
        { title: '불출요청번호', field: 'RTUN_REQUST_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '일련번호', field: 'RTUN_REQUST_SEQ_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '불출요청일', field: 'RTUN_REQUST_DE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '작업지시번호', field: 'OPERT_DRCT_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '공정번호', field: 'PROCS_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '공정명', field: 'PROCS_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '자재코드', field: 'MTRIL_CODE', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '자재명', field: 'MTRIL_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '중량', field: 'WT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '중량단위', field: 'WT_UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '두께', field: 'THICK', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '길이', field: 'LT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '폭', field: 'BT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '밀도', field: 'DN', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '가공종류', field: 'PRCSS_KND', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '재질', field: 'MTRQLT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '색상', field: 'COLOR', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '표준여부', field: 'STD_AT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: 'SPEC', field: 'SPEC', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '규격', field: 'STNDRD', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '규격종류', field: 'STNDRD_UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '규격X', field: 'STNDRD_X', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '규격Y', field: 'STNDRD_Y', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '규격Z', field: 'STNDRD_Z', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '요청단위', field: 'UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '요청수량', field: 'RTUN_REQUST_QY', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '창고코드', field: 'WRHOUS_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '창고명', field: 'WRHOUS_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '담당부서', field: 'CHRG_DEPT_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '담당자', field: 'CHARGER_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '불출요청사유', field: 'RTUN_REQUST_PRVONSH', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '불출요청확인여부', field: 'RTUN_REQUST_CNFIRM_AT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' },
      ]
    }
  },
  methods: {
    async setComm() {
      const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["RTUN_REQUST_CNFIRM_AT"])
      return new Promise((resolve) => {
        resolve(retdata)
        console.log(retdata)
        this.$store.commit("setFM", retdata)
      })
    },

  }
}
</script>