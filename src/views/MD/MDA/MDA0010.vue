<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="url" :grid_data="currentGridData" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" :form_at="true" />
      </template>
      <template #gridComponent>
        <FormGridComponent ref="formGridRef" :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_url="url"
          :grid_title="grid_title" :area_size1="area_size1" :menu_id="menu_id" :area_size2="area_size2"
          :form_title="form_title" :form_data="f_array" :form_file="form_file" :file_title="file_title" @update:gridData="handleGridDataUpdate" />
      </template>
    </S2ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import FormGridComponent from '@/components/FormGridComponent.vue';

export default {
  components: {
    ButtonComponent,
    FormGridComponent,
    SearchComponent,
    S2ViewComponent
  },
  async mounted() {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
    
    const visibleSettings = await this.fetchVisibleColumns();   
    this.applyVisibleSettings(visibleSettings); 

  },
  data() {
    return {
      viewNm: '회사정보',
      menu_id: "MDA0010",
      url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MD/MDA0010",
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '회사목록',
      area_size1: 'wp50',
      area_size2: 'wp50',
      s_array: [
        { name: '회사명', type: 'text', column: 'CMPNY_NM' },
        { name: '사업자등록번호', type: 'text', column: 'BIZRNO' },
        { name: '대표자명', type: 'text', column: 'RPRSNTV_NM' },
      ],
      g_array: [
        { title: '회사ID', field: 'CMPNY_ID', hozAlign: "center", width: '120', visible: true, editable: false, frozen: true, },
        { title: '로고파일', field: 'GROUP_FILE_ID', hozAlign: "left", width: '150', visible: true, editable: false, frozen: true, },
        { title: '회사명', field: 'CMPNY_NM', hozAlign: "left", width: '200', visible: true, editable: false, frozen: true, },
        { title: '회사명 영문', field: 'CMPNY_NM_ENG', hozAlign: "left", width: '180', visible: true, editable: false, },
        { title: '약어', field: 'CMPNY_NM_ABRV', hozAlign: "left", width: '150', visible: true, editable: false, },
        // { title: '구분', field: 'CMPNY_SE', hozAlign: "center", width: '150', visible: true, editable: false, },
        // { title: '사업자등록번호', field: 'BIZRNO', hozAlign: "center", width: '200', visible: true, editable: false, },
        // { title: '종목', field: 'ITEM_CODE', hozAlign: "center", width: '100', visible: true, editable: false, },
        // { title: '업태', field: 'BIZCND_CODE', hozAlign: "center", width: '100', visible: true, editable: false, },
        { title: '사용여부', field: 'USE_AT', hozAlign: 'center', width: '120', visible: true, editable: false, },
      ],
      form_title: '회사 상세 정보',
      f_array: [
        { field: 'CMPNY_ID', title: '회사ID', type: 'input', height: 'h70', colspan: '1', },
        { field: 'CMPNY_NM', title: '회사명', type: 'input', height: 'h70', colspan: '1', },
        { field: 'CMPNY_NM_ENG', title: '영문명', type: 'input', height: 'h70', colspan: '1', },
        { field: 'CMPNY_NM_ABRV', title: '회사명약어', type: 'input', height: 'h70', colspan: '1', },
        { field: 'CMPNY_SE', title: '구분', type: 'input', height: 'h70', colspan: '1', },
        { field: 'BIZRNO', title: '사업자등록번호', type: 'input', height: 'h70', colspan: '1', },
        { field: 'ITEM_CODE', title: '종목', type: 'input', height: 'h70', colspan: '1', },
        { field: 'BIZCND_CODE', title: '업태', type: 'input', height: 'h70', colspan: '1', },
        { field: 'RPRSNTV_NM', title: '대표자', type: 'input', height: 'h70', colspan: '1', },
        { field: 'POST_NO', title: '우편번호', type: 'input', height: 'h70', colspan: '1', },
        { field: 'ADRES1', title: '주소1', type: 'input', height: 'h70', colspan: '1', },
        { field: 'ADRES2', title: '주소2', type: 'input', height: 'h70', colspan: '1', },
        { field: 'EMAIL', title: '이메일', type: 'input', height: 'h70', colspan: '1', },
        { field: 'NATION_CODE', title: '국가', type: 'input', height: 'h70', colspan: '1', },
        { field: 'USE_AT', title: '사용여부', type: 'input', height: 'h70', colspan: '3', },
      ],
      form_file: [{ field: 'GROUP_FILE_ID', title: '로고', type: 'img', height: 'h200', colspan: '1', se: 'LOGO' },
        //  { field:'GROUP_FILE_ID', title:'파일', type:'file', height:'h200', colspan:'1', se:'FILE1'},
        //  { field:'GROUP_FILE_ID', title:'파일2', type:'file', height:'h200', colspan:'1', se:'FILE2'},
      ],
      file_title: 'CMPNY_NM',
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
            
        },
    }
}
</script>