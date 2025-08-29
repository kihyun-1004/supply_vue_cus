<template>
  <div>
    <S2ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id"/>
      </template>
      <template #searchComponent>

      </template>
      <template #gridComponent>
        <TreeGridComponent :grid_id="grid_id"
                           :grid_columns="g_array"
                           :grid_size="grid_size"
                           :grid_pk="grid_pk"
                           :grid_url="grid_url"
                           :grid_title="grid_title"
                           :menu_id="menu_id"
                           :grid_getcol="grid_getcol"
                           :grid_defval="grid_defval"
                           :tree_title="treelist_title"
                           :tree_url="tree_url"
                           :area_size="area_size"
                           :tree_searchcol="tree_searchcol"/>
      </template>
    </S2ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import TreeGridComponent from '@/components/TreeGridComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';
import * as commonjs from '@/assets/js/common.js';

export default {
  components: {
    ButtonComponent,
    TreeGridComponent,
    S2ViewComponent,
  },
  mounted() {
    this.setGridFocus();
    this.setComm();
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
  },
  data() {
    return {
      viewNm: '프로그램 관리',
      grid_defval: {CODE: 'UPPER_MENU_ID', NAME: 'UPPER_MENU_ID_NM'},
      grid_getcol: 'MENU_ID',
      tree_searchcol: 'MENU_NM',
      menu_id: 'SMA0020',
      area_size: 'wp30',
      treeData: [],
      treelist_title: '프로그램 목록',
      tree_url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.SupplyGatewayPort + '/common/SMA0020',
      //Tree List
      grid_id: 'table1of1',
      g_array: [
        {
          field: 'row',
          width: 50,
          formatter: 'rowSelection',
          titleFormatter: 'rowSelection',
          hozAlign: 'center',
          headerSort: false,
          frozen: true,
        },
        {title: 'STAT', field: 'STAT', visible: false, frozen: true},
        {title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true},
        {
          title: '메뉴ID',
          width: 120,
          field: 'MENU_ID',
          editor: 'input',
          editable: gridcol.reteditable,
          validator: this.setPagevali,
          hozAlign: 'center',
          frozen: true,
        },
        {
          title: '메뉴명',
          width: 200,
          field: 'MENU_NM',
          editor: 'input',
          hozAlign: 'left',
          frozen: true,
          validator: this.setPagevali,
        },
        {
          title: '상위메뉴ID', width: 120, field: 'UPPER_MENU_ID', editor: 'input', editable: false, hozAlign: 'center',
          validator: this.setPagevali,
        },
        {
          title: '상위메뉴명', width: 200, field: 'UPPER_MENU_ID_NM', editor: 'input', editable: false, hozAlign: 'left',
          validator: this.setPagevali,
        },
        {
          title: '화면경로',
          width: 200,
          field: 'SCRIN_COURS',
          editor: 'input',
          hozAlign: 'left',
          validator: this.setPagevali,
        },
        {
          title: '순번', width: 100, field: 'SN', editor: 'input', hozAlign: 'right', validator: this.setPagevali,
          cellEdited: gridcol.NumberCheck,
        },
        {
          title: '구분', width: 100, field: 'MENU_SE', editor: 'list', hozAlign: 'center', validator: this.setPagevali,
          formatter: gridcol.showcboText,
        },
        {
          title: '사용여부',
          width: 120,
          field: 'USE_AT',
          editor: 'list',
          hozAlign: 'center',
          formatter: gridcol.showcboText,
        },
        {
          title: '조회',
          width: 85,
          field: 'SELECT_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '신규',
          width: 85,
          field: 'NEW_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '저장',
          width: 85,
          field: 'STRE_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '수정',
          width: 85,
          field: 'UPDT_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '삭제',
          width: 85,
          field: 'DELETE_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '엑셀 업로드',
          width: 120,
          field: 'EXCEL_UPLOAD_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '엑셀 다운',
          width: 120,
          field: 'EXCEL_DWLD_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '출력',
          width: 85,
          field: 'PRNTING_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '기타1',
          width: 85,
          field: 'ETC01_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '기타2',
          width: 85,
          field: 'ETC02_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
        {
          title: '기타3',
          width: 85,
          field: 'ETC03_AT',
          editor: 'tickCross',
          formatter: 'tickCross',
          hozAlign: 'center',
          editable: gridcol.tickCheck,
        },
      ],
      grid_size: {width: '500px'},
      grid_url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.SupplyGatewayPort + '/common/SMA0020',
      grid_title: '프로그램 리스트',
      grid_pk: ['MENU_ID'],
    };
  },
  methods: {
    setGridFocus() {
      this.$store.dispatch('updateFG', this.grid_id);
    },
    async setComm() {
      const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ['USE_AT', 'MENU_SE']);
      return new Promise((resolve) => {
        resolve(retdata);
        this.$store.commit('setFM', retdata);
      });
    },
    setPagevali(cell) {
      if (cell.getRow().getData().STAT == 'I') {
        if (cell.getRow().getData().MENU_SE == 'M') {
          if (cell.getColumn().getField() == 'MENU_ID' || cell.getColumn().getField() == 'MENU_NM' ||
              cell.getColumn().getField() == 'SN') {
            if (cell.getValue() == undefined || cell.getValue() == null) {
              return false;
            } else {
              return true;
            }
          } else {
            return true;
          }
        } else if (cell.getRow().getData().MENU_SE == 'P') {
          if (cell.getColumn().getField() == 'MENU_ID' || cell.getColumn().getField() == 'MENU_NM' ||
              cell.getColumn().getField() == 'UPPER_MENU_ID' || cell.getColumn().getField() == 'SCRIN_ID' ||
              cell.getColumn().getField() == 'SCRIN_COURS' || cell.getColumn().getField() == 'USE_AT' ||
              cell.getColumn().getField() == 'SN') {
            if (cell.getValue() == undefined || cell.getValue() == null) {
              return false;
            } else {
              return true;
            }

          } else {
            return true;
          }
        } else {
          return false;
        }
      } else {
        return true;
      }
    },

  },
};
</script>