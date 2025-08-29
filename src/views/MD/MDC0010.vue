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
import SearchComponent from '@/components/SearchComponent.vue';
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';

export default {
  components: {
    ButtonComponent,
    MonoGridComponent,
    SearchComponent,
    S1ViewComponent
  },
  async mounted() {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
    
    // 동적 컬럼 적용용
    const visibleSettings = await this.fetchVisibleColumns();   
    this.applyVisibleSettings(visibleSettings); 
  },
  data() {
    return {
      viewNm:'공정정보',
      menu_id: "MDC0010",
      url: "http://"+this.$store.state.Hostname+":"+this.$store.state.CollectGatewayPort+"/collect/MD/MDC0010",
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '공정 목록',
      s_array: [
        { name: '공정명', type: 'text', column: 'PROCS_NM' },
      ],
      g_array: [
        { title: '대분류', width: 120, field: 'LCLAS_NM', visible: true, editable: false, hozAlign: "center", frozen:true },
        { title: '중분류', width: 120, field: 'MLSFC_NM', visible: true, editable: false, hozAlign: 'center', frozen:true},
        { title: '공정번호', width: 150, field: 'PROCS_NO', visible: true, editable: false, hozAlign: 'center', frozen:true},
        { title: '공정명', width: 200, field: 'PROCS_NM', visible: true, editable: false, hozAlign: "left", frozen:true },
        { title: '약어', width: 100, field: 'PROCS_ABRV', visible: true, editable: false, hozAlign: "left"},
        { title: '순번', width: 100, field: 'SN', visible: true, editable: false, hozAlign: "center" },
        { title: '중분류순번', width: 120, field: 'MLSFC_SN', visible: true, editable: false, hozAlign: "center" },
        { title: '다음공정', width: 200, field: 'NEXT_PROCS_NM', visible: true, editable: false, hozAlign: "left" },
        { title: '외주여부', width: 80, field: 'OUTORD_AT', visible: true, editable: false, hozAlign: "center" },
        { title: '담당부서', width: 120, field: 'CHRG_DEPT_NM', visible: true, editable: false, hozAlign: "center" },
        { title: '검사여부', width: 100, field: 'PRSEC_AT', visible: true, editable: false, hozAlign: "center" },
        { title: '사용여부', width: 100, field: 'USE_AT', visible: true, editable: false, hozAlign: "center" },
        { title: '비고', width: 300, field: 'RM', visible: true, editable: false, hozAlign: "left" },
      ],
      currentGridData: []
    }
  },
  methods: {
    handleGridDataUpdate(val) {
      this.currentGridData = val;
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
    }
  }
}
</script>