<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent :menu_id="menu_id" />
      </template>
      <template #etcButtonComponent>
        <li><a href="#" @click="selectUserList" title="공통버튼">인원정보 가져오기</a></li>
        <li><a href="#" @click="resetPassword" title="공통버튼">비밀번호 초기화</a></li>
      </template>
      <template #searchComponent>
        <SearchComponent :dataArray="main_s_array" :menu_id="menu_id" />
      </template>
      <template #gridComponent>
        <MonoGridComponent :grid_id="main_grid_id" :grid_columns="main_g_array" :grid_size="main_grid_size"
          :grid_url="main_url" :grid_pk="main_grid_pk" :grid_title="main_grid_title" :menu_id="menu_id">
          <template #additions>
            <div style="display: flex; padding-right: 45%; align-items: center;">
              <h4>초기 비밀번호는 "0000" 입니다.</h4>
            </div>
          </template>
        </MonoGridComponent>
      </template>
    </S1ViewComponent>
  </div>
  <PopupComponent :Popup_title="Popup_title" :grid_id="main_grid_id" :Popup_grid_id="pop_grid_id">
    <template #modal-search>
      <section class="search-box">
        <SearchComponent :dataArray="pop_s_array" :ispop="ispop" />
      </section>
    </template>
    <template #modal-content>
      <PopupGridComponent :popup_grid_id="pop_grid_id" :popup_grid_columns="pop_g_array" :popup_grid_size="pop_grid_size"
        :popup_grid_url="pop_url" :popup_grid_title="popup_grid_title"  />
    </template>
    <template #modal-btn>

    </template>
  </PopupComponent>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue';
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import PopupComponent from '@/components/PopupComponent.vue';
import PopupGridComponent from '@/components/PopupGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import * as gridcol from '@/assets/js/gridcolumn.js';
import * as commonjs from '@/assets/js/common.js';

export default {
  components: {
    ButtonComponent,
    MonoGridComponent,
    PopupComponent,
    PopupGridComponent,
    SearchComponent,
    S1ViewComponent
  },
  mounted() {
    this.setGridFocus();
    this.setComm();
  },
  data() {
    return {
      viewNm: '사용자관리',
      main_grid_id: 'table1',
      main_url: "http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/common/SMA0010",
      main_grid_title: '사용자 목록',
      main_grid_pk: ['EMPLYR_ID'],
      main_grid_size: { width: '500px' },
      menu_id: 'SMA0010',
      main_s_array: [
        { name: '사용자ID', type: 'text', column: 'EMPLYR_ID' },
        { name: '사용자명', type: 'text', column: 'EMPLYR_NM' },
      ],
      main_g_array: [
        { field: 'row', formatter: "rowSelection", width: 50, titleFormatter: "rowSelection", hozAlign: "center", headerSort: false, frozen: true, },
        { title: 'STAT', field: 'STAT', visible: false, frozen: true, },
        { title: 'INDEX', field: 'G_INDEX', visible: false, frozen: true, },
        { title: '회사ID', field: 'CMPNY_ID', editor: 'input', editable: gridcol.reteditable, visible: false, frozen: true, },
        { title: '사용자ID', field: 'EMPLYR_ID', editor: 'input', editable: gridcol.reteditable, validator: "required", width: 150, frozen: true, },
        { title: '사용자명', field: 'EMPLYR_NM', editor: 'input', validator: "required", width: 180, frozen: true, },
        { title: '사번', field: 'EMPL_NO', editor: 'input', width: 150, frozen: true, },
        { title: '거래처 코드', field: 'BCNC_ID', editor: 'input', width: 180 },
        { title: '부서', field: 'DEPT_CD', editor: 'input', width: 120 },
        { title: '직책', field: 'JBRP_CD', editor: 'list', width: 120, formatter: gridcol.showcboText, },
        { title: '이메일', field: 'EMAIL', editor: 'input', hozAlign: "left", width: 250 },
        { title: '전화번호', field: 'TEL_NO', editor: 'input', width: 200 },
        { title: '사용시작일', field: 'PRMISN_BGNDE', editor: 'date', width: 150 },
        { title: '사용종료일', field: 'PRMISN_ENDDE', editor: 'date', width: 150 },
        { title: '비고', field: 'RM', editor: "input", width: 300, hozAlign:'left' },
        { title: '등록일자', field: 'REGIST_DT', editor: "input", editable: false, hozAlign: "left", visible: false },
        { title: '등록자', field: 'REGISTER_ID', editor: "input", editable: false, visible: false },
      ],
      /*:::::::::::::::::::::인원정보 그리드:::::::::::::::::::::::::::::*/

      pop_grid_id: 'table2',
      pop_url: "http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/common/SMA0010_P",
      Popup_title: '인원정보 가져오기',
      popup_grid_title: '인원정보 목록',
      pop_grid_size: { height: '500px', width: '300px' },
      pop_s_array: [
        { name: '사원번호', type: 'text', column: 'EMPLYR_ID_P' },
        { name: '사원명', type: 'text', column: 'EMPLYR_NM_P' },
      ],
      pop_g_array:[
        { field: 'row', formatter: "rowSelection", width: 50, titleFormatter: "rowSelection", hozAlign: "center", headerSort: false },
        { title: 'STAT', field: 'STAT', visible: false },
        { title: '회사ID', field: 'CMPNY_ID', visible: false },
        { title: '사원번호', field: 'EMPL_NO', editable: false, hozAlign:'center', width:150 },
        { title: '사원명', field: 'EMPLYR_NM', editable: false, hozAlign:'center' },
        { title: '부서', field: 'DEPT_NM', editable: false, hozAlign:'center', width:150 },
        { title: '직책', field: 'JBRP_NM', editable: false, hozAlign:'center', width:150 },
        { title: '이메일', field: 'EMAIL', editable: false, hozAlign: "left", },
        { title: '전화번호', field: 'TEL_NO', editable: false, hozAlign: "center", },
      ],
      ispop: true,
      modalCheck: false,
    }
  },
  methods: {
    async setComm() {
      const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["JBRP_CD"])
      return new Promise((resolve) => {
        resolve(retdata)
        this.$store.commit("setFM", retdata)
      })
    },
    setGridFocus() {
      this.$store.dispatch('updateFG', this.main_grid_id);
    },
    resetPassword() {
      this.$store.commit('setBC', { TYPE: 'UPPW', DT: new Date() })
    },
    selectUserList() {
      this.$store.commit('setPC', new Date())
    },
  }
}
</script>