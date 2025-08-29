<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :grid_columns="g_array" :grid_title="grid_title" :grid_url="url" :grid_data="currentGridData" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" :form_at="true"/>
      </template>
      <template #gridComponent>
        <FormGridComponent :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_url="url"
                           :grid_title="grid_title" :area_size1="area_size1" :menu_id="menu_id" :area_size2="area_size2"
                           :form_title="form_title" :form_data="f_array" :form_file="form_file"  @update:gridData="handleGridDataUpdate" />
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
  components:{
    ButtonComponent,
    FormGridComponent,
    SearchComponent,
    S2ViewComponent
  },
  mounted() {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      viewNm:'계측기정보',
      menu_id: "MDH0010",
      url: "http://"+this.$store.state.Hostname+":"+this.$store.state.CollectGatewayPort+"/collect/MD/MDH0010",
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '계측기 목록',
      area_size1:'wp40',
      area_size2:'wp60',
      s_array: [
        { name: '계측기 명', type: 'text', column: 'MEQ_NM' },
        { name: '계측기 구분', type: 'list', column: 'MEQ_SE', options: [], all_at: 'Y' },
      ],
      g_array: [
        { title: '순번', field: 'SN', hozAlign: "center", width:50, editable:false, frozen:true, },
        { title: '계측기번호', field: 'MEQ_NO', hozAlign: "left", width: 120, editable: false, frozen:true, },
        { title: '계측기명', field: 'MEQ_NM', hozAlign: "left", width: 185, editable: false, },
        { title: '사용여부', field: 'USE_AT', hozAlign: 'center', width: 80, editable: false, },
      ],
      currentGridData: [],
      form_title:'계측기 상세 정보',
      f_array:[
        { field:'MEQ_NO', title:'계측기 번호', type:'input', height:'h70', colspan:'1',},
        { field:'MEQ_NM', title:'계측기 명', type:'input', height:'h70', colspan:'1',},
        { field:'MEQ_ABRV', title:'계측기 약어', type:'input', height:'h70', colspan:'1',},
        { field:'MEQ_SE', title:'계측기 구분', type:'input', height:'h70', colspan:'1',},
        { field:'MODEL_NO', title:'모델번호', type:'input', height:'h70', colspan:'1',},
        { field:'SERIAL_NO', title:'시리얼번호', type:'input', height:'h70', colspan:'1',},
        { field:'STNDRD' ,title:'규격', type:'input',height:'h70', colspan:'1',},
        { field:'CHRG_DEPT_NM' ,title:'담당 부서', type:'input', height:'h70', colspan:'1',},
        { field:'MNFCTUR_DE' ,title:'제조 일자', type:'input', height:'h70', colspan:'1',},
        { field:'INSTL_DE' ,title:'설치 일자', type:'input', height:'h70', colspan:'1',},
        { field:'ASSRNC_END_DE', title:'보증만료 일자', type:'input', height:'h70', colspan:'1', },
        { field:'USE_AT', title:'사용여부', type:'input', height:'h70', colspan:'1',},
        { field:'MANAGE_QY', title:'관리 수량', type:'input', height:'h70', colspan:'1',},
        { field:'CHARGER_NM', title:'담당자', type:'input', height:'h70', colspan:'1',},
        { field:'INSTL_PLACE', title:'계측기 위치', type:'input', height:'h70', colspan:'1',},
        { field:'MAKR', title:'제조 업체', type:'input', height:'h70', colspan:'1',},
        { field:'PRESV_CYCLE', title:'보전 주기', type:'input', height:'h70', colspan:'1',},
        { field:'DSUSE_DE', title:'폐기 일자', type:'input', height:'h70', colspan:'1',},
        { field:'RM', title:'비고', type:'input',height:'h70', colspan:'3',},
      ],
      form_file:[{ field:'GROUP_FILE_ID', title:'계측기사진', type:'img', height:'h200', colspan:'1', se:'LOGO' },
                //  { field:'GROUP_FILE_ID', title:'파일', type:'file', height:'h200', colspan:'1', se:'FILE1'},
                //  { field:'GROUP_FILE_ID', title:'파일2', type:'file', height:'h200', colspan:'1', se:'FILE2'},
                ]
    }
  },
  methods: {
    handleGridDataUpdate(val) {
        this.currentGridData = val;
    }
  }
}
</script>