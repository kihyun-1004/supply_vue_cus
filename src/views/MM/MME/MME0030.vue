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
// import * as gridcol from '@/assets/js/gridcolumn.js';
// import * as commonjs from '@/assets/js/common.js';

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
      viewNm: '자재불출현황',
      menu_id: 'MME0030',
      url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MME0030",
      s_array: [
        { name: '작업지시번호', type: 'text', column: 'OPERT_DRCT_NO' },
        { name: '공정명', type: 'text', column: 'PROCS_NM' },
        { name: '자재명', type: 'text', column: 'MTRIL_NM' },
        { name: '창고명', type: 'text', column: 'WRHOUS_NM' },
        { name: '불출일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['RTUN_DE_ST', 'RTUN_DE_ED'] },
      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '자재불출현황',
      g_array: [
        { title: '작업지시번호', field: 'OPERT_DRCT_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '공정번호', field: 'PROCS_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '공정명', field: 'PROCS_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '자재코드', field: 'MTRIL_CODE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '자재명', field: 'MTRIL_NM', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '구분', field: '_TYPE', width: 120, visible: true, editable: false, hozAlign: 'center',  frozen: true },
        { title: '일자', field: 'RTUN_DE', width: 120, visible: true, editable: false, hozAlign: 'center',  },
        { title: '단위', field: 'UNIT', width: 120, visible: true, editable: false, hozAlign: 'center',  },
        { title: '수량', field: 'RTUN_QY', width: 120, visible: true, editable: false, hozAlign: 'center',  },
        { title: '담당부서', field: 'CHRG_DEPT_NM', width: 120, visible: true, editable: false, hozAlign: 'center',  },
        { title: '담당자', field: 'CHARGER_NM', width: 120, visible: true, editable: false, hozAlign: 'center',  },
        { title: '창고번호', field: 'WRHOUS_NO', width: 120, visible: true, editable: false, hozAlign: 'center',  },
        { title: '창고명', field: 'WRHOUS_NM', width: 120, visible: true, editable: false, hozAlign: 'center',  },
        { title: '사유', field: 'RTUN_PRVONSH', width: 120, visible: true, editable: false, hozAlign: 'center',  },
        { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center',  },
      ],
      currentGridData: []
    }
  },
  methods: {
    // async setComm() {
    //   const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["RTUN_REQUST_CNFIRM_AT"])
    //   return new Promise((resolve) => {
    //     resolve(retdata)
    //     console.log(retdata)
    //     this.$store.commit("setFM", retdata)
    //   })
    // },
    handleGridDataUpdate(val) {
        this.currentGridData = val;
    }
  }
}
</script>