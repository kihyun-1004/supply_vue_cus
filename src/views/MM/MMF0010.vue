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
import * as commonjs from '@/assets/js/common.js'; // 기존에 주석처리되어있음. 7/3 주석 해제
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
  components: {
    ButtonComponent,
    MonoGridComponent,
    SearchComponent,
    S1ViewComponent
  },
  mounted() {
    this.setComm(); // 7/3  추가
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      viewNm: '물류이동정보',
      menu_id: 'MMF0010',
      url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MMF0010",
     // url:  "http://" + "127.0.0.1" + ":" + this.$store.state.CollectGatewayPort + "/collect/MM/MMF0010",
      s_array: [
        { name: '입출번호', type: 'text', column: 'IPP_NO' },
        { name: '자재코드', type: 'text', column: 'MTRIL_CODE' },
        { name: '자재명', type: 'text', column: 'MTRIL_NM' },
        { name: '입출구분', type: 'list', column: 'IPP_SE', options: [], all_at: 'Y' },
        { name: '입출유형', type: 'list', column: 'IPP_TY', options: [], all_at: 'Y' },
        { name: '창고명', type: 'text', column: 'WRHOUS_NM' },
        { name: '이동창고명', type: 'text', column: 'MVMN_WRHOUS_NM' },
        { name: '입출일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['IPP_DE_ST', 'IPP_DE_ED'] },

      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '물류 이동 목록',
      g_array: [
        { title: '입출번호', field: 'IPP_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '일련번호', field: 'IPP_SEQ_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '입출일', field: 'IPP_DE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true,formatter: gridcol.DateFormatter },
        { title: '입출구분', field: 'IPP_SE', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '입출유형', field: 'IPP_TY', width: 120, visible: true, editable: false, hozAlign: 'center' },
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
        { title: '단위', field: 'UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '이동수량', field: 'QY', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '창고번호', field: 'WRHOUS_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '창고명', field: 'WRHOUS_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '이동창고번호', field: 'MVMN_WRHOUS_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '이동창고명', field: 'MVMN_WRHOUS_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' },
      ],
      currentGridData: []
    }
  },
  methods: {
    // 7/3  추가
        async setComm() {
      // 필요한 코드명을 배열로 작성
      const codeList = ["IPP_SE", "IPP_TY"];
      const retdata = await commonjs.setformatter(this.$store.state.cmpny_id, codeList);

      this.s_array.forEach(item => {
        if (item.type === 'list' && retdata[item.column]) {
          // "전체" + 실제 옵션
          item.options = [{ value: '', label: '전체' }, ...retdata[item.column]];
        }
      });
    },
    //   async setComm() {
    //     const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["MTRIL_TY", "PURCHS_UNIT", "UNTPC_SE"])
    //     return new Promise((resolve) => {
    //       resolve(retdata)
    //       console.log(retdata)
    //       this.$store.commit("setFM", retdata)
    //     })
    //   },

    handleGridDataUpdate(val) {
        this.currentGridData = val;
    }
  }
}
</script>