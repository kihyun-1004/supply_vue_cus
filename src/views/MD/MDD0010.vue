<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id"
                         :grid_columns="g_array"
                         :grid_title="grid_title"
                         :grid_url="grid_url"
                         :upper_mtril_code="selectedUpperMtrilCode"
                         :grid_getcol="grid_getcol"
                         :grid_data="currentGridData"/>
      </template>
      <template #searchComponent>

      </template>
      <template #gridComponent>
        <TreeGridComponent :grid_id="grid_id"
                             :grid_columns="g_array"
                             :grid_size="grid_size"
                             :grid_url="grid_url"
                             :grid_title="grid_title"
                             :menu_id="menu_id"
                             :grid_getcol="grid_getcol"
                             :tree_title="treelist_title"
                             :tree_url="tree_url"
                             :area_size="area_size"
                             :tree_searchcol="tree_searchcol"
                             @update:gridData="handleGridDataUpdate"/>
      </template>
    </S2ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import TreeGridComponent from '@/components/TreeGridComponent.vue';

export default {
  components: {
    TreeGridComponent,
    ButtonComponent,
    S2ViewComponent,
  },
  mounted() {
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      viewNm: 'BOM 정보',
      menu_id: 'MDD0010',
      area_size: 'wp40',
      grid_id: 'table1of1',
      grid_size: {width: '500px'},
      grid_getcol: 'UPPER_MTRIL_CODE',
      grid_url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.CollectGatewayPort + '/collect/MD/MDD0010',
      grid_title: '하위 자재 목록',
      g_array: [
        {title: '순번', width: 80, field: 'LEVEL', editable: false, hozAlign: 'center', frozen: true},
        {title: '상세자재코드', width: 150, field: 'UPPER_MTRIL_CODE', editable: false, hozAlign: 'center', frozen: true},
        {title: '상위자재명', width: 200, field: 'UPPER_MTRIL_NM', editable: false, hozAlign: 'left', frozen: true},
        {title: '자재코드', width: 150, field: 'MTRIL_CODE', editable: false, hozAlign: 'center'},
        {title: '자재명', width: 200, field: 'MTRIL_NM', editable: false, hozAlign: 'left'},
        {title: '소요량', width: 100, field: 'REQREQY', editable: false, hozAlign: 'right'},
        {title: '사용여부', width: 120, field: 'USE_AT', editable: false, hozAlign: 'center'},
        {title: '비고', width: 300, field: 'ETC03_AT', editable: false, hozAlign: 'left'},
      ],
      currentGridData: [],
      treeData: [],
      treelist_title: 'BOM 목록',
      tree_url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.CollectGatewayPort + '/collect/MD/MDD0010_D',
      tree_searchcol: 'MTRIL_NM',
      selectedUpperMtrilCode: '',
    };
  },
  methods: {
    handleGridDataUpdate(val) {
      this.currentGridData = val;
      if (val.length > 0) {
        this.selectedUpperMtrilCode = val[0].UPPER_MTRIL_CODE;
      } else {
        this.selectedUpperMtrilCode = '';
      }
    },
  },

};
</script>