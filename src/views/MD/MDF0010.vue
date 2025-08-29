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
     <!-- PDF 뷰어 컴포넌트 사용 -->
     <PDFViewer :pdfUrl="pdfUrl" v-if="isPDFViewerVisible" />  
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import PDFViewer from '@/components/PDFViewer.vue';
import * as commonjs from '@/assets/js/common.js';

export default {
  components: {
    ButtonComponent,
    MonoGridComponent,
    SearchComponent,
    S1ViewComponent,
    PDFViewer,
  
  },
  mounted() {
    this.setComm();
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      viewNm:'작업표준서정보',
      menu_id: "MDF0010",
      url: "http://"+this.$store.state.Hostname+":"+this.$store.state.CollectGatewayPort+"/collect/MD/MDF0010",
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '작업표준서정보',
      s_array: [
        { name: '문서명', type: 'text', column: 'DOC_NM' },
        { name: '문서구분', type: 'list', column: 'DOC_SE',options: [], all_at: 'Y'  },
        { name: '공정명', type: 'text', column: 'PROCS_NM'},
      ],
      // grid column Params
      g_array: [
        { field: 'row', formatter: "rowSelection", width: '3px', titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, frozen:true },
        { title: 'STAT', field: 'STAT', visible: false, frozen:true },
        { title: 'INDEX', field: 'G_INDEX', visible: false, frozen:true },
        { title: '회사ID', width: 120, field: 'CMPNY_ID', editable: false, hozAlign: "center", visible: false, frozen:true },
        { title: '문서번호', width: 120, field: 'DOC_NO', editable: false, hozAlign: 'center', frozen:true }, // visible false -> true 변경
        { title: '개정번호', width: 100, field: 'REFORM_NO', editable: false, hozAlign: "center" }, // 컬럼추가
        { title: '문서구분', width: 110, field: 'DOC_SE', editable: false, hozAlign: 'center', cellClick: this.openLogoModal, }, // 컬럼위치변경
        { title: '문서명', width: 300, field: 'DOC_NM', editable: false, hozAlign: "left", frozen:true },
        { title: '문서구분', width: 110, field: 'DOC_SE', editable: false, hozAlign: 'center', cellClick: this.openLogoModal, },
        { title: '제/개정사유', width: 250, field: 'REFORM_PRVONSH', editable: false, hozAlign: "left" },
        { title: '제/개정일자', width: 120, field: 'REFORM_DE', editable: false, visible: false, hozAlign: "center" }, // visible true -> false 변경
        { title: '공정번호', width: 100, field: 'PROCS_NO', editable: false, hozAlign: "center" },
        { title: '공정명', width: 180, field: 'PROCS_NM', editable: false, hozAlign: "left" },
        { title: '파일명', width: 300, field: 'GROUP_FILE_NM', editable: false, hozAlign: "left" },
        { title: '사용여부', width: 100, field: 'USE_AT', editable: false, hozAlign: "center" },
        { title: '비고', width: 300, field: 'RM', editable: false, hozAlign: "left" },
        { title: '문서보기', width: 100, field: 'GROUP_FILE_ID', editable: false, hozAlign: "center",formatter: this.buttonFormatter,cellClick: this.handleButtonClick },
       
      ],
      currentGridData: [],
      logoimg: '',
      isPDFViewerVisible: false,
      pdfUrl:'',
      modalCheck: false,
    }
  },
  methods: {
    setGridFocus() {
      this.$store.dispatch('updateFG', this.grid_id);
    },
     // 행안에 버튼 클릭
     buttonFormatter(cell) {
      var data = cell.getRow().getData();
      
			if(data.GROUP_FILE_ID != null && data.GROUP_FILE_ID != ""){
        const buttonHtml =  '<a href="#" title="PDF보기" class="btn btn-view"></a>';
				return buttonHtml; 
			} else{
				return "";
      }
    },
    async handleButtonClick(e, cell) {
      var data = cell.getRow().getData();
      if(data.GROUP_FILE_ID != null && data.GROUP_FILE_ID != ""){
        this.pdfUrl = encodeURI('http://'+this.$store.state.Hostname+':'+this.$store.state.SupplyGatewayPort+'/displayPDF?GFI=' + data.GROUP_FILE_ID)
        window.open(this.pdfUrl)
			} 
    },
    async setComm() {
      const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["DOC_SE"])
      return new Promise((resolve) => {
        resolve(retdata)
        this.$store.commit("setFM", retdata)
      })
    },
    handleGridDataUpdate(val) {
            this.currentGridData = val;
    }
  }
}
</script>