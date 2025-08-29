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
  mounted() {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      viewNm:'검사항목정보',
      menu_id: "MDG0010",
      url: "http://"+this.$store.state.Hostname+":"+this.$store.state.CollectGatewayPort+"/collect/MD/MDG0010",
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '검사 항목 목록',
      s_array: [
        { name: '공정번호', type: 'text', column: 'PROCS_NO' },
        { name: '점검항목명', type: 'text', column: 'PRSEC_IEM_NM' },
      ],
      g_array: [
        { title: '검사유형', width: 120, field: 'PRSEC_TY', editable: false, hozAlign: "center", frozen:true },
        { title: '공정번호', width: 120, field: 'PROCS_NO', editable: false, hozAlign: 'center', frozen:true },
        { title: '공정명', width: 180, field: 'PROCS_NM', editable: false, hozAlign: 'left', frozen:true },
        { title: '항목구분', width: 120, field: 'PRSEC_IEM_SE', editable: false, hozAlign: "center", frozen:true },
        { title: '항목번호', width: 120, field: 'PRSEC_IEM_NO', editable: false, hozAlign: 'center', frozen:true },
        { title: '항목명', width: 150, field: 'PRSEC_IEM_NM', editable: false, hozAlign: "left", frozen:true },
        { title: '항목내용', width: 220, field: 'PRSEC_IEM_CN', editable: false, hozAlign: "left" },
        { title: '검사방법', width: 120, field: 'PRSEC_MTH', editable: false, hozAlign: "center" },
        { title: '단위', width: 120, field: 'UNIT', editable: false, hozAlign: "center" },
        { title: '하한값', width: 120, field: 'LWLT_VALUE', editable: false, hozAlign: "right" },
        { title: '상한값', width: 120, field: 'UPLMT_VALUE', editable: false, hozAlign: "right" },
        { title: '사용여부', width: 120, field: 'USE_AT', editable: false, hozAlign: "center" },
        { title: '비고', width: 180, field: 'RM', editable: false, hozAlign: "left" },
      ],
      currentGridData: []
    }
  },
  methods: {
    handleGridDataUpdate(val) {
      this.currentGridData = val;
    }
  }
}
</script>