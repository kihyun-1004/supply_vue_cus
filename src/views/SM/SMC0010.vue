<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" :form_at="form_at" />
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
      </template>
      <template #gridComponent>
        <NoticeGridComponent :area_size1="area_size1" :area_size2="area_size2" :grid_id="grid_id" :grid_columns="g_array" :grid_size="grid_size" :grid_title="grid_title" 
                             :form_title="form_title" :form_url="form_url" :file_se="file_se" :file_no="file_no" :file_atch_nm="file_atch_nm"
                             :menu_id="menu_id"/>
      </template>
    </S2ViewComponent>
  </div>
</template>
  
<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import NoticeGridComponent from '@/components/NoticeGridComponent.vue';

export default {
  components: {
    ButtonComponent,
    NoticeGridComponent,
    SearchComponent,
    S2ViewComponent,
  },
  mounted() {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      area_size1: 'wp60',
      area_size2: 'wp40',
      viewNm: '공지사항 관리',
      menu_id: 'SMC0010',
      grid_id: 'tableToForm',
      grid_size: { width: '500px' },
      grid_title: '공지사항 목록',
      form_title: '공지사항 작성란',
      form_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.SupplyGatewayPort + "/common/SMC0010",
      form_at: true,
      file_se: 'SM',
      file_no: 'GROUP_FILE_ID',
      file_atch_nm: '공지사항 첨부파일',
      s_array: [
        { name: '작성일자', type: 'date', defval: 'M', fromto_at:true, column: ['START_DATE', 'END_DATE'] },
        { name: '구분', type: 'list', column: 'NOTICE_SE', options: [], all_at: 'Y' },
        { name: '작성자', type: 'text', column: 'WRTER' },
        { name: '제목', type: 'text', column: 'NOTICE_SJ' }

      ],
      g_array: [
        { field: 'row', width: 50, formatter: "rowSelection", titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, frozen: true, },
        { title: 'STAT', field: 'STAT', visible: false, frozen: true, },
        { title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true, },
        { title: '회사ID', field: 'CMPNY_ID', visible: false, frozen: true, },
        { title: '번호', field: 'NOTICE_NO', hozAlign: 'center', width: 80, frozen: true, visible: false, },
        { title: '작성일자', field: 'WRITNG_DE', hozAlign: 'center', width: 120, frozen: true, },
        { title: '작성자', field: 'WRTER', hozAlign: 'center', width: 120, frozen: true, },
        { title: '구분', field: 'NOTICE_SE_NM', hozAlign: 'center', width: 120, },
        { title: '제목', field: 'NOTICE_SJ', hozAlign: 'left', width: 280 },
        { title: '적용시작일', field: 'APPLC_BEGIN_DE', hozAlign: 'center', width: 120, },
        { title: '적용종료일', field: 'APPLC_END_DE', hozAlign: 'center', width: 120, },
        { title: '첨부파일 여부', field: 'FILE_AT', hozAlign: 'center', width: 120, visible: false, },
        { title: '조회수', field: 'RDCNT', hozAlign: 'center', width: 80 },
      ],
    }
  },
}

</script>