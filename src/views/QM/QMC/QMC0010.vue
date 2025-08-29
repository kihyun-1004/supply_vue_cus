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
import * as gridcol from '@/assets/js/gridcolumn.js';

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
      viewNm:'성적서정보',
      menu_id: "QMC0010",
      url: "http://"+this.$store.state.Hostname+":"+this.$store.state.CollectGatewayPort+"/collect/QM/QMC0010",
      // url: "http://localhost:7301/collect/QM/QMC0010",
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '성적서정보',
      s_array: [
        { name: '성적서종류', type: 'list', column: 'DOC_SE',options: [], all_at: 'Y'  },
        { name: '문서등록일', type: 'date', defval: 'Y', fromto_at:true, column: ['START_DATE', 'END_DATE'] },
        { name: '문서번호', type: 'text', column: 'DOC_NO'},
        { name: '문서명', type: 'text', column: 'DOC_NM' },
        { name: '프로젝트번호', type: 'text', column: 'PROCS_NO'},
      ],
      // grid column Params
      g_array: [
        { title: '회사ID', width: 120, field: 'CMPNY_ID', hozAlign: "center", visible: false},
        { title: '성적서 구분', width: 150, field: 'DOC_SE',  hozAlign: 'center', frozen:true},
        { title: '문서등록일', width: 140, field: 'WRITNG_DE',  hozAlign: 'center', frozen:true, formatter: gridcol.DateFormatter},
        { title: '문서번호', width: 200, field: 'DOC_NO',  hozAlign: 'center', frozen:true },
        { title: '문서명', width: 380, field: 'DOC_NM',  hozAlign: "left", frozen:true },
        { title: 'version', width: 120, field: 'REV',  hozAlign: "right" },
        { title: '프로젝트번호', width: 200, field: 'PROCS_NO',  hozAlign: "center" },
        { title: '담당부서', width: 140, field: 'CHRG_DEPT_NM',  hozAlign: "center" },
        { title: '담당자', width: 140, field: 'CHARGER_NM',  hozAlign: "center" },
        { title: '문서파일', width: 120, field: 'GROUP_FILE_ID',  hozAlign: "center", formatter: this.buttonFormatter,cellClick: this.handleButtonClick }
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
        const responsePdfurl = encodeURI('http://'+this.$store.state.Hostname+':'+this.$store.state.SupplyGatewayPort+'/displayPDF?GFI=' + data.GROUP_FILE_ID)
        try{
          const response = await fetch(this.pdfUrl, { method: 'HEAD'})
          if(response.ok) {
            this.pdfUrl = responsePdfurl;
            window.open(this.pdfUrl)
          } else {
            alert('파일경로에 문서가 존재하지 않습니다.');
          }
        } catch (error) {
          alert('PDF 파일 확인 중 오류가 발생했습니다.');
        }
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