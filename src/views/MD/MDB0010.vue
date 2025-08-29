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
import MonoGridComponent from '@/components/MonoGridComponent.vue';
import SearchComponent from '@/components/SearchComponent.vue';
import S1ViewComponent from '@/components/S1ViewComponent.vue';
import * as commonjs from '@/assets/js/common.js';

export default {
  components: {
    ButtonComponent,
    MonoGridComponent,
    SearchComponent,
    S1ViewComponent
  },

  async mounted() {
    this.setComm(); // 7/2 추가
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name);

    const visibleSettings = await this.fetchVisibleColumns();
    this.applyVisibleSettings(visibleSettings);

  },
  data() {
    return {
      viewNm: '품목정보',
      menu_id: 'MDB0010',
      // url: "http://localhost:" + this.$store.state.CollectGatewayPort + "/collect/MD/ERP_MDB0010",
      url: "http://" + this.$store.state.Hostname + ":" + this.$store.state.CollectGatewayPort + "/collect/MD/ERP_MDB0010",
      s_array: [
        { name: '품목명칭', type: 'text', column: 'PROD_NM' },
        { name: '품목타입', type: 'text', column: 'TYPE_CD' },
        { name: '제품군명칭', type: 'text', column: 'GROUP_NM' },
      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '품목목록',
      g_array: [
        { title: '품목코드', field: 'PROD_CD', width: 175, visible: true, editable: false, hozAlign: 'center', frozen: true },
        { title: '품목명칭', field: 'PROD_NM', width: 255, visible: true, editable: false, hozAlign: 'left', frozen: true },
        { title: '품목타입', field: 'TYPE_CD', width: 120, visible: true, editable: false, hozAlign: 'center', },
        { title: '제품군코드', field: 'GROUP_CD', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '제품군명칭', field: 'GROUP_NM', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: 'SIDE1구분', field: 'SIDE1_CD', width: 120, visible: true, editable: false, hozAlign: 'right' },
        { title: 'SIDE2구분', field: 'SIDE2_CD', width: 120, visible: true, editable: false, hozAlign: 'right' },
        { title: 'SIDE3구분', field: 'SIDE3_CD', width: 120, visible: true, editable: false, hozAlign: 'right' },
        { title: '폭', field: 'WIDTH_QT', width: 120, visible: true, editable: false, hozAlign: 'right' },
        { title: '길이', field: 'LENGTH_DT', width: 120, visible: true, editable: false, hozAlign: 'right' },
        { title: '두께1', field: 'THICK1_DT', width: 120, visible: true, editable: false, hozAlign: 'right' },
        { title: '두께2', field: 'THICK2_DT', width: 120, visible: true, editable: false, hozAlign: 'right' },
        { title: '두께3', field: 'THICK3_DT', width: 120, visible: true, editable: false, hozAlign: 'right' },
        { title: '단위', field: 'UNIT_CD', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '허용공차', field: 'TOLERANCE_TX', width: 120, visible: true, editable: false, hozAlign: 'right' },        
        { title: '방음력', field: 'SOUND_TX', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '방화구역등급', field: 'FIRECLASS_TX', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: 'Pallet 기준 물량', field: 'PALWEIGHT_QT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: 'Feeding Length', field: 'FEEDLENGTH_QT', width: 150, visible: true, editable: false, hozAlign: 'center' },
        { title: '제품용도', field: 'USE_CD', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '최소폭', field: 'MINWIDTH_QT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '시작폭', field: 'STARTWIDTH_QT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '최대길이', field: 'MAXLENGTH_QT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '최소길이', field: 'MINLENGTH_QT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '코일강종', field: 'COIL_CD', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '코일두께', field: 'COILTHICK_QT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '기준중량', field: 'STDWEIGHT_QT', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '기준단위', field: 'STDUNIT_CD', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '암면류코드', field: 'WOOL_CD', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '접착체류코드', field: 'BOND_CD', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '희석제류코드', field: 'EBOND_CD', width: 120, visible: true, editable: false, hozAlign: 'center' },
        { title: '비고', field: 'RM', width: 120, visible: true, editable: false, hozAlign: 'center' },
      ],
      currentGridData: []
    }
  },
  // methods: {
  //   async setComm() {
  //     const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["USE_AT"])
  //     return new Promise((resolve) => {
  //       resolve(retdata)
  //       console.log(retdata)
  //       this.$store.commit("setFM", retdata)
  //     })
  //   },

  // }
  methods: {
    handleGridDataUpdate(val) {
      console.log('handleGridDataUpdate:', val);
      this.currentGridData = val;
    },
    async setComm() {
      const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ["USE_AT"])
      return new Promise((resolve) => {
        resolve(retdata)
        console.log(retdata)
        this.$store.commit("setFM", retdata)
      })
    },
    async Print() {
      let gridData = this.grid_data && this.grid_data.length ? this.grid_data : this.$store.state.gridData_Y;
      console.log('Print - gridData:', gridData);
      // ...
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
    }


  }
}
</script>