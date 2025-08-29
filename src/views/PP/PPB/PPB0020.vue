<template>
  <div>
    <S1ViewComponent :viewNm="viewNm">
      <template #buttonComponent>
        <ButtonComponent
            :menu_id="menu_id"
            :grid_columns="g_array"
            :grid_title="grid_title"
            :grid_url="url"
            :grid_data="currentGridData"
        />
      </template>

      <template #searchComponent>
        <SearchComponent :dataArray="s_array" :menu_id="menu_id"/>
      </template>

      <template #gridComponent>
        <MonoGridComponent
            :grid_id="grid_id"
            :grid_columns="g_array"
            :grid_size="grid_size"
            :grid_url="url"
            :grid_title="grid_title"
            :menu_id="menu_id"
            :grid_data="currentGridData"
            @update:gridData="val => currentGridData = val.data"
        />
      </template>
    </S1ViewComponent>
  </div>
</template>

<script>
import ButtonComponent from '@/components/ButtonComponent.vue'
import MonoGridComponent from '@/components/MonoGridComponent.vue'
import SearchComponent from '@/components/SearchComponent.vue'
import S1ViewComponent from '@/components/S1ViewComponent.vue'
import * as commonjs from '@/assets/js/common.js'
import * as gridcol from '@/assets/js/gridcolumn.js'

export default {
  components: {
    ButtonComponent,
    MonoGridComponent,
    SearchComponent,
    S1ViewComponent,
  },
  data () {
    return {
      viewNm: '작업일지',
      menu_id: 'PPB0020',
      // url: 'http://localhost:' + this.$store.state.CollectGatewayPort + '/collect/PP/ERP_PPB0020',
      url: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.CollectGatewayPort +
          '/collect/PP/ERP_PPB0020',
      s_array: [
        { name: '작업구분', type: 'list', column: 'work_gb', options: [], all_at: 'N' },
        { name: '생산처', type: 'text', column: 'outer_cd' },
        { name: '작업일자', type: 'date', fromto_at: true, difdt: 7, defval: 'N', column: ['work_DE_ST', 'work_DE_ED'] },
      ],
      grid_id: 'table1',
      grid_size: { width: '500px' },
      grid_title: '품목목록',
      g_array: [
        // 최초 진입 시 기본 컬럼 (WORK_GB: FORMING 기준)
        {
          title: '생산처',
          field: 'outer_cd',
          width: 125,
          hozAlign: 'center',
          visible: true,
          editable: false,
          frozen: true,
        },
        {
          title: '작업구분',
          field: 'work_gb',
          width: 125,
          hozAlign: 'center',
          visible: true,
          editable: false,
          frozen: true,
        },
        {
          title: '작업일자',
          field: 'work_DE',
          width: 125,
          hozAlign: 'center',
          visible: true,
          editable: false,
          frozen: true,
          formatter: gridcol.DateFormatter,
        },
        {
          title: '작업시간',
          field: 'work_TIME',
          width: 125,
          hozAlign: 'center',
          visible: true,
          editable: false,
          frozen: true,
          formatter: gridcol.DateFormatter,
        },
        {
          title: '기계구분',
          field: 'machine_kb',
          width: 125,
          hozAlign: 'center',
          visible: true,
          editable: false,
          frozen: true,
        },
        {
          title: '투입코일',
          field: 'lot_no',
          width: 125,
          hozAlign: 'center',
          visible: true,
          editable: false,
          frozen: true,
        },
        {
          title: '일련번호',
          field: 'seq_no',
          width: 125,
          hozAlign: 'center',
          visible: true,
          editable: false,
          frozen: true,
        },
        {
          title: 'FORMING 길이(mm)',
          field: 'length_qt',
          width: 125,
          hozAlign: 'right',
          visible: true,
          editable: false,
          formatter: gridcol.AmountFormatter,
        },
        { title: '입고수량', field: 'input_qt', width: 125, hozAlign: 'center', visible: true, editable: false },
        { title: '출고수량', field: 'output_qt', width: 125, hozAlign: 'center', visible: true, editable: false },
        { title: '재고수량', field: 'stock_qt', width: 125, hozAlign: 'center', visible: true, editable: false },
        {
          title: '작업지시일자',
          field: 'order_DE',
          width: 125,
          hozAlign: 'center',
          visible: true,
          editable: false,
          formatter: gridcol.DateFormatter,
        },
        { title: '지시일련번호', field: 'ordseq_no', width: 125, hozAlign: 'center', visible: true, editable: false },
        { title: '프로젝트번호', field: 'project_no', width: 125, hozAlign: 'center', visible: true, editable: false },
        { title: '작업대상 PALLET', field: 'workpt_no', width: 125, hozAlign: 'center', visible: true, editable: false },
        { title: '작업일련번호', field: 'wseq_no', width: 125, hozAlign: 'center', visible: true, editable: false },
        { title: 'CL 작업일련번호', field: 'cseq_no', width: 125, hozAlign: 'center', visible: true, editable: false },
      ],
      currentGridData: [],
      watchSkipOnce: true, // 최초 watch 동작 방지용
    }
  },

  methods: {
    handleGridDataUpdate (val) {
      // console.log('handleGridDataUpdate:', val);
      this.currentGridData = val
    },
    async setComm () {
      const retdata = await commonjs.setformatter(this.$route.params.cmpny_id, ['USE_AT'])
      return new Promise((resolve) => {
        resolve(retdata)
        console.log(retdata)
        this.$store.commit('setFM', retdata)
      })
    },
    async Print () {
      let gridData = this.grid_data && this.grid_data.length ? this.grid_data : this.$store.state.gridData_Y
      console.log('Print - gridData:', gridData)
      // ...
    },
  },
//   computed: {
//     workGb() {
//     return this.$store.state.searchData.PPB0020?.work_gb;
//   }
// },
  watch: {
    '$store.state.searchData.PPB0020.work_gb' (newVal) {
      if (this.watchSkipOnce) {
        this.watchSkipOnce = false
        return
      }

      const workGb = newVal
      console.log('👀 WORK_GB 변경됨:', workGb)

      this.currentGridData = []

      if (workGb === 'FORMING') {
        this.g_array = [
          {
            title: '생산처',
            field: 'outer_cd',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
          },
          {
            title: '작업구분',
            field: 'work_gb',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
          },
          {
            title: '작업일자',
            field: 'work_DE',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
            formatter: gridcol.DateFormatter,
          },
          {
            title: '작업시간',
            field: 'work_TIME',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
            formatter: gridcol.DateFormatter,
          },
          { title: '기계구분', field: 'machine_kb', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '투입코일', field: 'lot_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '일련번호', field: 'seq_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          {
            title: 'FORMING 길이(mm)',
            field: 'length_qt',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            formatter: gridcol.AmountFormatter,
          },
          { title: '입고수량', field: 'input_qt', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '출고수량', field: 'output_qt', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '재고수량', field: 'stock_qt', width: 125, hozAlign: 'center', visible: true, editable: false },
          {
            title: '작업지시일자',
            field: 'order_DE',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            formatter: gridcol.DateFormatter,
          },
          { title: '지시일련번호', field: 'ordseq_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '프로젝트번호', field: 'project_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '작업대상 PALLET', field: 'workpt_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '작업일련번호', field: 'wseq_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: 'CL 작업일련번호', field: 'cseq_no', width: 125, hozAlign: 'center', visible: true, editable: false },
        ]
      } else {
        this.g_array = [
          {
            title: '생산처',
            field: 'outer_cd',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
          },
          {
            title: '작업구분',
            field: 'work_gb',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
          },
          {
            title: '작업일자',
            field: 'work_DE',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
            formatter: gridcol.DateFormatter,
          },
          {
            title: '작업시간',
            field: 'work_TIME',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
            formatter: gridcol.DateFormatter,
          },
          {
            title: '작업공정',
            field: 'work_cd',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
          },
          {
            title: '프로젝트번호',
            field: 'project_no',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
          },
          {
            title: '제품군코드',
            field: 'group_cd',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            frozen: true,
          },
          { title: 'PALLET 번호', field: 'pallet_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '공정순서', field: 'work_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          {
            title: 'HEIGHT_1',
            field: 'height1_qt',
            width: 125,
            hozAlign: 'right',
            visible: true,
            editable: false,
            formatter: gridcol.AmountFormatter,
          },
          {
            title: 'HEIGHT_2',
            field: 'height2_qt',
            width: 125,
            hozAlign: 'right',
            visible: true,
            editable: false,
            formatter: gridcol.AmountFormatter,
          },
          { title: '입고수량', field: 'input_qt', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '출고수량', field: 'output_qt', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '재고수량', field: 'stock_qt', width: 125, hozAlign: 'center', visible: true, editable: false },
          {
            title: '작업지시일자',
            field: 'order_DE',
            width: 125,
            hozAlign: 'center',
            visible: true,
            editable: false,
            formatter: gridcol.DateFormatter,
          },
          { title: '지시일련번호', field: 'seq_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '발주서번호', field: 'order_no', width: 125, hozAlign: 'center', visible: true, editable: false },
          { title: '발주일련번호', field: 'order_seq', width: 125, hozAlign: 'center', visible: true, editable: false },
        ]
      }
    },
  },
  mounted () {
    this.setComm()
    this.$store.dispatch('logSave', this.$router.currentRoute.value.name)

    const today = this.$luxon.DateTime.now().toFormat('yyyy-MM-dd')
    const sevenDaysAgo = this.$luxon.DateTime.now().minus({ days: 7 }).toFormat('yyyy-MM-dd')

    this.$store.commit('setSearchData', {
      ...this.$store.state.searchData,
      [this.menu_id]: {
        ...(this.$store.state.searchData[this.menu_id] || {}),
        work_gb: 'FORMING', // 기본값
        work_DE_ST: sevenDaysAgo,  // 날짜 시작
        work_DE_ED: today,  // 날짜 끝
      },
    })
  },
}
</script>
