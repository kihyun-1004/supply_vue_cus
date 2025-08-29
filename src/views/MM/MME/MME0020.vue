<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="url"
                         :grid_data="currentGridData"/>
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id"/>
      </template>
      <template #gridComponent>
        <MonoGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_url="url"
                           :grid_title="grid_title" :menu_id="menu_id" @update:gridData="handleGridDataUpdate"/>
      </template>
    </S1ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue'
import MonoGridComponent from '@/components/MonoGridComponent.vue'
import SearchComponent from '@/components/SearchComponent.vue'
import S1ViewComponent from '@/components/S1ViewComponent.vue'
import * as gridcol from '@/assets/js/gridcolumn.js'
// import * as commonjs from '@/assets/js/common.js';

export default {
  components: {
    ButtonComponent,
    MonoGridComponent,
    SearchComponent,
    S1ViewComponent,
  },
  async mounted () {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name)
    const visibleSettings = await this.fetchVisibleColumns();
    this.applyVisibleSettings(visibleSettings);
  },
  data () {
    return {
      viewNm: '불출실적정보',
      menu_id: 'MME0020',
      url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.CollectGatewayPort +
          '/collect/MM/ERP_MME0020',
      // url: "http://localhost:7301/collect/MM/ERP_MME0020",

      // s_array: [
      //   { name: '불출번호', type: 'text', column: 'RTUN_NO' },
      //   { name: '작업지시번호', type: 'text', column: 'OPERT_DRCT_NO' },
      //   { name: '공정명', type: 'text', column: 'PROCS_NM' },
      //   { name: '자재명', type: 'text', column: 'MTRIL_NM' },
      //   { name: '창고명', type: 'text', column: 'WRHOUS_NM' },
      //   { name: '불출일', type: 'date', fromto_at:true, difdt:7, defval: 'N', period: 7, column: ['RTUN_DE_ST', 'RTUN_DE_ED'] },
      // ],
      s_array: [
        { name: '구분', type: 'list', column: 'MTRIL_SE', options: [], all_at: 'Y' },
        { name: '출고일자', type: 'date', fromto_at: true, defval: 'W', column: ['OUTPUT_BEGIN_DE', 'OUTPUT_END_DE'] },
      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '불출 실적 목록',
      // g_array: [
      //   { title: '불출번호', field: 'RTUN_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
      //   { title: '일련번호', field: 'RTUN_SEQ_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
      //   { title: '불출일', field: 'RTUN_DE', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
      //   { title: '작업지시번호', field: 'OPERT_DRCT_NO', width: 120, visible: true, editable: false, hozAlign: 'center', frozen: true },
      //   { title: '공정번호', field: 'PROCS_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '공정명', field: 'PROCS_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '자재코드', field: 'MTRIL_CODE', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '자재명', field: 'MTRIL_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '중량', field: 'WT', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '중량단위', field: 'WT_UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '두께', field: 'THICK', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '길이', field: 'LT', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '폭', field: 'BT', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '밀도', field: 'DN', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '가공종류', field: 'PRCSS_KND', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '재질', field: 'MTRQLT', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '색상', field: 'COLOR', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '표준여부', field: 'STD_AT', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: 'SPEC', field: 'SPEC', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '규격', field: 'STNDRD', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '규격단위', field: 'STNDRD_UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '규격X', field: 'STNDRD_X', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '규격Y', field: 'STNDRD_Y', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '규격Z', field: 'STNDRD_Z', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '불출단위', field: 'UNIT', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '불출수량', field: 'RTUN_QY', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '창고번호', field: 'WRHOUS_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '창고명', field: 'WRHOUS_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '담당부서', field: 'CHRG_DEPT_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '담당자', field: 'CHARGER_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '불출요청번호', field: 'RTUN_REQUST_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '불출요청일련번호', field: 'RTUN_REQUST_SEQ_NO', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '불출사유', field: 'RTUN_PRVONSH', width: 120, visible: true, editable: false, hozAlign: 'center' },
      //   { title: '비고', field: 'RM', width: 300, visible: true, editable: false, hozAlign: 'center' },
      // ],
      g_array: [
        { title: '회사', field: 'CMPNY_ID', width: 150, hozAlign: 'center', visible: false },
        { title: '자재구분', field: 'MTRIL_SE_NM', width: 180, hozAlign: 'center' },
        { title: '출고일자', field: 'OUTPUT_DT', width: 170, hozAlign: 'center', formatter: gridcol.DateFormatter },
        { title: '출고번호', field: 'OUTPUT_NO', width: 120, hozAlign: 'center' },
        { title: '출고구분', field: 'OUTPUT_NM', width: 200, hozAlign: 'center' },
        { title: '출고수량', field: 'OUTPUT_QT', width: 150, hozAlign: 'right', formatter: gridcol.AmountFormatter },
        { title: '생산처', field: 'OUTER_CD', width: 170, hozAlign: 'center' },
        { title: '작업일자', field: 'WORK_DT', width: 170, hozAlign: 'center', formatter: gridcol.DateFormatter },
        { title: '작업시간', field: 'WORK_TM', width: 120, hozAlign: 'center', formatter: gridcol.DateFormatter },
        { title: '작업공정', field: 'WORK_CD', width: 120, hozAlign: 'center' },
        { title: '문서번호', field: 'DOCU_NO', width: 120, hozAlign: 'center' },
      ],
      currentGridData: [],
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
    handleGridDataUpdate (val) {
      this.currentGridData = val
    },

    // 컬럼 visible 여부 가져오기
    async fetchVisibleColumns() {
      const cmpny_id = this.$route.params.cmpny_id;
      const menu_id = this.menu_id;
      // const url = 'http://127.0.0.1:8000/common/SMA0070_V?cmpny_id=' + cmpny_id + '&menu_id=' + menu_id;
      const url = "http://" + this.$store.state.Hostname + ":" + this.$store.state.SupplyGatewayPort + "/common/SMA0070_V?cmpny_id=" + cmpny_id + "&menu_id=" + menu_id;
      const response = await this.$http.get(url);
      return response.data; // 서버에서 COL_NM, USE_AT 형태의 배열을 리턴한다고 가정
    },

    // visible 세팅하기
    applyVisibleSettings(visibleSettings) {
      const colVisibleMap = {};
      visibleSettings.forEach(col => {
        colVisibleMap[col.COL_NM] = col.USE_AT === 'Y';
      });

      this.g_array = this.g_array.map(col => ({
        ...col,
        visible: colVisibleMap[col.field] !== undefined ? colVisibleMap[col.field] : col.visible
      }));
    },

    async onExcelImported() {
      // 그리드 컴포넌트에 reload 메소드가 있다면 호출
      this.$refs.monoGrid?.reload?.();
      // 없으면 기존 조회 액션/이벤트로 재조회 트리거
      // this.$store.dispatch('grid/reload', { menu_id: this.menu_id });
    }
  },

}
</script>