<template>
  <div>
      <S2ViewComponent :viewNm="viewNm">
          <template #buttonComponent>
              <ButtonComponent :menu_id="menu_id" />
          </template>
          <template #searchComponent>
              <SearchComponent :dataArray="s_array" :menu_id="menu_id" />
          </template>
          <template #gridComponent>
              <HDGridComponent :detail_grids="grids" :menu_id="menu_id" :is_row="is_row"/>
          </template>
      </S2ViewComponent>
  </div>
</template>

<script>
import S2ViewComponent from '@/components/S2ViewComponent.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
import HDGridComponent from '@/components/HDGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import * as commonjs from '@/assets/js/common.js';
import * as gridcol from '@/assets/js/gridcolumn.js';

export default {
  components: {
      ButtonComponent,
      HDGridComponent,
      SearchComponent,
      S2ViewComponent
  },
  mounted() {
      this.setGridFocus();
      this.setComm();
      this.$store.dispatch('logSave', this.$router.currentRoute.value.name); // 로그 저장 Action
  },
  data() {
      return {
          s_array: [
              { name: '코드명', type: 'text', column: 'MJR_NM' },
              { name: '구분', type: 'list', column: 'MJR_TY', options: [], all_at: 'Y' },
              { name: '업무분류', type: 'list', column: 'JOB_CL', options: [], all_at: 'Y' },
          ],
          menu_id: 'SMD0010',
          viewNm: '공통코드 관리',
          is_row:false,
          grids: [
              [
                  {
                      sn:1,
                      hor: 'hp100',
                      ver: 'wp100',
                      grid_id: 'table1of2',
                      grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.SupplyGatewayPort + "/common/SMD0010",
                      grid_title: '공통코드 목록',
                      grid_pk: ['MJR_CODE'],
                      grid_size: { width: '500px' },
                      grid_defval: { MJR_LT: 5, USE_AT: 'Y' },
                      grid_columns: [
                          { title: 'STAT', field: 'STAT', width: 100, visible: false, frozen: true, },
                          { title: 'INDEX', field: 'G_INDEX', width: 100, visible: false, frozen: true, },
                          { title: '회사ID', field: 'CMPNY_ID', width: 100, visible: false, frozen: true, },
                          { field: 'row', width: 50, formatter: "rowSelection", titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, frozen: true, },
                          { title: '코드', field: 'MJR_CODE', width: 180, hozAlign: 'center', rowHandle: true, editor: 'input', editable: gridcol.reteditable, validator: "required", frozen: true, },
                          { title: '코드명', field: 'MJR_NM', width: 200, hozAlign: 'left', editor: 'input', validator: "required", frozen: true, },
                          { title: '구분', field: 'MJR_TY', width: 120, editor: "list", formatter: gridcol.showcboText, },
                          { title: '업무분류', field: 'JOB_CL', width: 120, hozAlign: 'center', editor: "list", formatter: gridcol.showcboText, validator: "required", },
                          { title: '코드 길이', field: 'MJR_LT', width: 110, hozAlign: 'center', rowHandle: true, editor: 'input', validator: this.setPagevali, cellEdited: gridcol.NumberCheck },
                          { title: '사용여부', width: 120, field: 'USE_AT', editor: "list", hozAlign: 'center', formatter: gridcol.showcboText, validator: "required", },
                          { title: '비고', field: 'RM', width: 300, editor: 'input', hozAlign: 'left' },
                      ]
                  }], [
                  {
                      sn:2,
                      hor: 'hp100',
                      ver: 'wp100',
                      grid_id: 'table2of2',
                      grid_title: '상세코드 목록',
                      grid_size: { width: '500px' },
                      grid_url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.SupplyGatewayPort + "/common/SMD0011",
                      grid_pk: ['MJR_CODE', 'MNR_CODE'],
                      grid_getcol: ['MJR_CODE'],
                      grid_defval: { USE_AT: 'Y' },
                      grid_columns: [
                          { field: 'row', width: 50, formatter: "rowSelection", titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, frozen: true },
                          { title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true, width: 100 },
                          { title: '코드', field: 'MJR_CODE', hozAlign: 'left', visible: false, width: 100, frozen: true },
                          { title: '상세코드', field: 'MNR_CODE', width: 150, frozen: true, editor: 'input', editable: gridcol.reteditable, validator: "required" },
                          { title: '상세코드명', field: 'MNR_NM', width: 200, frozen: true, hozAlign: 'left', editor: 'input', validator: "required" },
                          { title: '약어', field: 'MNR_ABRV', hozAlign: 'center', width: 120, editor: "input", },
                          { title: '사용여부', field: 'USE_AT', hozAlign: 'center', width: 120, editor: "list", formatter: gridcol.showcboText, validator: "required", },
                          { title: '순번', field: 'SN', hozAlign: 'center', width: 80, editor: 'input', validator: "required", cellEdited: gridcol.NumberCheck },
                          { title: '속성값1', field: 'ATRB01_VALUE', hozAlign: 'center', editor: 'input', width: 150, },
                          { title: '속성값2', field: 'ATRB02_VALUE', hozAlign: 'center', editor: 'input', width: 150, },
                          { title: '속성값3', field: 'ATRB03_VALUE', hozAlign: 'center', editor: 'input', width: 150 },
                          { title: '속성값4', field: 'ATRB04_VALUE', hozAlign: 'center', editor: 'input', width: 150, },
                          { title: '속성값5', field: 'ATRB05_VALUE', hozAlign: 'center', editor: 'input', width: 150, },
                          { title: 'I/F상세코드1', field: 'INTRFC_MNR01_CODE', hozAlign: 'center', editor: 'input', width: 150, },
                          { title: 'I/F상세코드2', field: 'INTRFC_MNR02_CODE', hozAlign: 'center', editor: 'input', width: 150, },
                          { title: 'I/F상세코드3', field: 'INTRFC_MNR03_CODE', hozAlign: 'center', editor: 'input', width: 150, },
                          { title: 'I/F상세코드4', field: 'INTRFC_MNR04_CODE', hozAlign: 'center', editor: 'input', width: 150, },
                          { title: 'I/F상세코드5', field: 'INTRFC_MNR05_CODE', hozAlign: 'center', editor: 'input', width: 150, },
                          { title: '비고', field: 'RM', editor: 'input', hozAlign: 'left', width: 200, },
                      ]
                  }
              ]]
      }
  },
  methods: {
      setGridFocus() {
          this.$store.dispatch('updateFG', this.grid_id1);
      },
      async setComm() {
          const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["USE_AT", "JOB_CL", "MJR_TY"])
          return new Promise((resolve) => {
              resolve(retdata)
              this.$store.commit("setFM", retdata)
          })
      },
      setPagevali(cell) {
          if (cell.getColumn().getField() == "MJR_LT") {
              if (isNaN(Number(cell.getValue()))) {
                  return false
              } else {
                  return true
              }
          }
      }
  },
}

</script>