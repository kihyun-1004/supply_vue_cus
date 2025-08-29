<template>
  <div class="grid-tit">
    <div class="tit">
      <h3>{{ grid_title }}</h3>
      <p class="total-txt">
        <span>총</span>
        <span class="grid_tot" :data-tot="grid_id">0</span>
        <span>건</span>
      </p>
    </div>
    <slot name="additions"></slot>
  </div>
  <div class="grid-wrap">
    <div class="QWERTYUIOP" :id="grid_id">
    </div>
  </div>
  <Loading v-model:active="active" :is-full-page="true" :can-cancel="false"/>
</template>

<script>
import axios from 'axios'
import { TabulatorFull as Tabulator } from 'tabulator-tables'
import { getCurrentDateTime } from '@/assets/js/common.js'
import Loading from 'vue-loading-overlay'
import 'vue-loading-overlay/dist/css/index.css'

export default {
  components: { Loading },
  props: {
    //////////// 그리드 ////////////
    grid_columns: { //그리드 컬럼
      default: () => [],
    },
    grid_defval: { //grid에 행 추가시, 기본으로 넣을 값
      default: () => {
      },
    },
    grid_id: {  //그리드 id
      default: () => '',
    },
    grid_pk: { // 그리드 저장 시, 필수값
      default: () => [],
    },
    grid_size: { //그리드 넓이
      default: () => '',
    },
    grid_title: { //그리드 title
      default: () => '',
    },
    grid_url: { //api url
      default: () => '',
    },
    ///////////////////////////////
    ///////////////////////////////
    menu_id: {
      default: () => '', //메뉴ID
    },
    grid_data: {  //동적 그리드 데이터
      default: () => [],
    },
  },
  mounted () {
    this.initializeTable()

    this.table.on('rowAdded', function (row) {
      row.toggleSelect()
    })

    this.table.on('cellEdited', function (cell) {
      var curcell = cell.getValue()
      var oldcell = cell.getOldValue()

      if (oldcell == undefined && curcell == '') {
        return
      } else if (oldcell == undefined) {
        oldcell = ''
      }

      if (curcell != null || curcell != '') {
        if (cell.getColumn().getDefinition().editor == 'tickCross' ||
            cell.getColumn().getDefinition().editor == 'list' ||
            cell.getColumn().getDefinition().editor == 'number') {
          if (curcell != oldcell) {
            var checkrow = cell.getRow()
            checkrow.select()
          }
          return
        }
        // editor가 number를 사용하면 edit 상태에서 값이 보이지 않는 형상이 있음
        // 그래서, editor를 input으로 변경하여 사용
        // edit 상태에서 다른 cell 클릭시, replace 에러 발생 type을 확인하여 아래의 로직 수행
        if (typeof (oldcell) == 'string' && typeof (curcell) == 'string') {
          curcell = curcell.replace(' ', '')
          oldcell = oldcell.replace(' ', '')
        }
        if (curcell != oldcell && curcell.length != oldcell.length) {
          var row = cell.getRow()
          row.select()
          return
        }
      }

      if (!cell.getRow().getCell('row').getValue()) {
        console.log('desel')
        cell.getRow().deselect()
        cell.getRow().getCell('row').setValue(true)
        return
      }

    })
  },
  data () {
    return {
      active: false,
      count: -1,
      axiosData: [],
      iApiRes: '',
      iApiResData: '',
    }
  },
  watch: {
    //버튼
    '$store.state.BC': {
      handler () {
        const TYPE = this.$store.state.BC.TYPE

        if (TYPE == 'Q') {
          this.SEARCH()
        } else if (TYPE == 'A') {
          if (typeof (this.$store.state.BC.DT) == 'object') {
            this.gridRowAdd()
          }
        } else if (TYPE == 'S') {
          console.log(typeof (this.$store.state.BC.DT))
          if (typeof (this.$store.state.BC.DT) == 'object') {
            this.SAVE()
          }
        } else if (TYPE == 'D') {
          this.DELETE()
        } else if (TYPE == 'E') {

          this.ed()

          // const fd = this.table.getData();
          // this.table.getColumns().forEach((c) => {
          //     if (c.getDefinition().formatterParams != undefined) {
          //         fd.forEach((d) => {
          //             d[c.getDefinition().field] = c.getDefinition().formatterParams[d[c.getDefinition().field]]
          //         })
          //     }
          // })
          // console.log(fd)

          // const today = this.$luxon.DateTime.now().toFormat("yyyyMMddHHmm");

          // this.table.download("xlsx", this.grid_title + "_" + today + ".xlsx", { sheetName: this.grid_title });

        } else if (TYPE == 'UPPW') {
          if (this.grid_id == this.$store.state.FG.focus) {
            let saveDatas = this.table.getSelectedRows()
            let rowCheck = true
            if (saveDatas.length == 0) {
              this.$toast.info('패스워드를 초기화 할 행을 선택해주세요.')
              return
            } else {
              saveDatas.forEach(r => {
                if (r.getData().EMPLYR_ID == undefined) {
                  rowCheck = false
                  return
                }
              })
              if (rowCheck == false) {
                this.$toast.error('잘못된 행이 포함되어있습니다. 다시 행을 선택해주세요.')
              } else if (confirm('초기화 하시겠습니까?')) {
                saveDatas.forEach(row => {
                  const param = row.getData()
                  param.TYPE = 'UPPW'
                  if (param.STAT == 'U') {
                    axios.post(this.grid_url, { ...param, CMPNY_ID: this.$route.params.cmpny_id }).
                        then((res) => {
                          console.log(res.data)
                          this.$toast.success('초기화 완료')
                          this.table.deselectRow()
                        }).
                        catch((error) => {
                          console.log(error)
                        })
                  }
                })
              }
            }
          }
        }
      },
    },
    '$store.state.FM': {
      handler () {
        this.$store.state.FM.forEach(d => {
          this.table.getColumns().forEach(c => {
            if (c.getField() == d.column) {
              this.table.updateColumnDefinition(d.column, {
                formatterParams: d.value,
                editorParams: { values: d.value },
              })
            }
          })
        })
      },
    },
    '$store.state.POC': {
      handler () {
        if (this.grid_id == this.$store.state.FG.focus) {
          if (this.$store.state.popupData.length > 0) {
            var G_INDEX = this.count--
            const BV = { G_INDEX: G_INDEX }
            this.$store.state.popupData.forEach(r => {
              this.table.addData([{ ...BV, ...r.getData(), STAT: 'I' }], true, 1)
            })
            this.$store.commit('setPopupData', [])
          }
        }
      },
    },
    //동적 컬럼 생성
    grid_columns: {
      handler (newCols) {
        if (this.table) {
          this.table.setColumns(newCols)
        }
      },
      deep: true,
    },
    grid_data: {
      handler (newData) {
        if (this.table) {
          this.table.setData(newData)
        }
      },
      deep: true,
    },
  },
  methods: {
    initializeTable () { // Grid init
      this.table = new Tabulator('#' + this.grid_id, {
        index: 'G_INDEX',
        validationMode: 'highlight',
        columns: this.grid_columns,
        columnHeaderVertAlign: 'middle',    // 컬럼명 가운데 정렬
        width: this.grid_size.width,
        layout: 'fitColumns',
        rowFormatter: function (row) {
          var data = row.getData()
          if (data.STAT == 'I') {
            row.getElement().style.color = 'blue'
          }
        },
      })
    },
    //??
    initializeSearch () {
      axios.post(this.grid_url, { CMPNY_ID: this.$route.params.cmpny_id, TYPE: 'Q' }).then((res) => {
        this.table.setData(res.data)
      }).catch((error) => console.log(error))
    },
    //록시 몰라서 남김
    customEditor (cell) {
      const currentValue = cell.getValue() == null ? '' : cell.getValue()
      const editorContainer = document.createElement('div')
      editorContainer.classList.add('custom-editor-container')

      const inputElement = document.createElement('input')
      inputElement.id = 'A' + cell.getRow().getData().G_INDEX
      inputElement.type = 'text'
      inputElement.value = currentValue
      inputElement.readOnly = true

      const buttonElement = document.createElement('button')
      buttonElement.textContent = '클릭'
      buttonElement.addEventListener('click', () => {
        const newValue = cell.getValue()
        cell.setValue(cell.getColumn()._column.field, newValue)
        document.querySelector('#A' + cell.getRow().getData().G_INDEX).value = newValue
      })

      editorContainer.appendChild(inputElement)
      editorContainer.appendChild(buttonElement)

      return editorContainer
    },
    gridRowAdd () {
      var G_INDEX = this.count--
      const BV = { G_INDEX: G_INDEX, STAT: 'I', CMPNY_ID: this.$route.params.cmpny_id }
      this.table.addData([{ ...BV, ...this.grid_defval }], true, 1)
    },
    async SEARCH () {
      const CMPNY_ID = this.$route.params.cmpny_id
      console.log('SEARCCH 진입')
      try {
        this.active = true
        if (this.grid_url.includes('common')) { // POST 방식
          this.iApiRes = await axios.post(this.grid_url,
              { ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID })
          this.iApiResData = this.iApiRes.data
          this.table.setColumns(this.grid_columns)
        } else { // GET 방식 (MSE0020 포함)
          this.iApiRes = await axios.get(this.grid_url,
              { params: { ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID } })
          // === menu_id별 분기 ===
          if (this.menu_id === 'MSE0020') {
            // 동적 컬럼 추출
            this.iApiResData = this.iApiRes.data.body
            const staticFields = ['OPR_DE', 'EQP_NM', 'OPR_TM', 'NON_OPR_TM', 'OPR_RATE', 'NON_OPR_RATE']
            const dynamicCols = []
            if (this.iApiResData.length > 0) {
              Object.keys(this.iApiResData[0]).forEach(key => {
                if (!staticFields.includes(key)) {
                  dynamicCols.push({ title: key, field: key, width: 100, hozAlign: 'right' })
                }
              })
            }
            const allColumns = [
              { title: '가동일자', field: 'OPR_DE', width: 120, hozAlign: 'center', frozen: true },
              { title: '설비명', field: 'EQP_NM', width: 180, hozAlign: 'center', frozen: true },
              { title: '가동시간', field: 'OPR_TM', width: 120, hozAlign: 'right' },
              { title: '비가동시간', field: 'NON_OPR_TM', width: 120, hozAlign: 'right' },
            ]
            if (dynamicCols.length > 0) {
              allColumns.push({ title: '비가동사유', columns: dynamicCols })
            }
            allColumns.push(
                { title: '가동률', field: 'OPR_RATE', width: 100, hozAlign: 'right' },
                { title: '비가동률', field: 'NON_OPR_RATE', width: 100, hozAlign: 'right' },
            )
            this.table.setColumns(allColumns)
          } else {
            this.iApiResData = this.iApiRes.data.body
            this.table.setColumns(this.grid_columns)
          }
          this.table.setData(this.iApiResData)
        }
        document.querySelectorAll('.grid_tot').forEach((t) => {
          if (t.dataset.tot === this.grid_id) {
            t.innerHTML = this.iApiResData.length
          }
        })
        if (this.table.getData().length === 0) { //데이터 조회시 데이터가 없으면 오류 메시지 출력
          this.$toast.error('조회된 데이터가 없습니다.')
          return
        }
        this.table.clearSort()
      } catch (error) {
        console.log(error)
      } finally {
        this.active = false
      }
    },
    async SAVE () {
      var userinfo = JSON.parse(sessionStorage.getItem('userInfo'))
      let isValid = true
      let isRowValid = true

      let saveDatas = this.table.getSelectedRows()
      if (saveDatas.length === 0) {
        this.$toast.info('저장할 행을 선택해주세요')
        return
      }

      for (const row of saveDatas) {
        if (row.validate().length > 0) {
          isRowValid = false
          break
        }
      }

      if (!isRowValid) {
        this.$toast.error('검증 오류')
        return
      }

      const Arr = saveDatas.map(row => this.grid_pk.map(p => row.getData()[p]).join(''))
      const set = new Set(Arr)

      if (Arr.length !== set.size) {
        this.$toast.error('중복된 값이 존재합니다.')
        return
      }

      if (confirm('저장 하시겠습니까?')) {
        console.log('')
      } else {
        return
      }

      for (const row of saveDatas) {
        const param = row.getData()
        param.TYPE = 'U'

        if (param.STAT === 'I') {
          try {
            param.CMPNY_ID = this.$route.params.cmpny_id
            const res = await axios.post(this.grid_url, { ...param, REGISTER_ID: userinfo.emplyr_id })
            if (res.data[0].CNT > 0) {
              isValid = false
            }
          } catch (error) {
            console.log(error)
          }
        }
      }

      if (isValid) {
        let cnt = 0
        for (const row of saveDatas) {
          const param = row.getData()
          param.TYPE = 'S'

          try {
            const res = await axios.post(this.grid_url,
                { CMPNY_ID: this.$route.params.cmpny_id, REGISTER_ID: userinfo.emplyr_id, ...param })
            cnt++
            console.log(res.data)
            this.table.deselectRow()
            if (row.getElement()) {
              row.getElement().style.color = 'black'
            }
          } catch (error) {
            console.log(error)
            this.$toast.error('저장 실패')
          }
        }

        if (cnt === saveDatas.length) {
          if (typeof this.$store.state.BC.DT != 'string') {
            this.$toast.success('저장 완료')
          }
        }
      } else {
        this.$toast.error('검증 실패')
      }
    },

    async DELETE () {
      let deleteDatas = this.table.getSelectedRows()

      if (deleteDatas.length === 0) {
        this.$toast.info('삭제할 행을 선택해주세요')
        return
      }
      if (confirm('삭제 하시겠습니까?')) {
        console.log('')
      } else {
        return
      }

      deleteDatas.map(async (row) => {
        this.table.deleteRow(row)
        const param = row.getData()
        param.TYPE = 'D'

        try {
          const response = await axios.post(this.grid_url,
              { ...param, CMPNY_ID: this.$route.params.cmpny_id })
          return response
        } catch (error) {
          console.log(error)
          throw error
        }
      })

      this.$toast.success('삭제 완료')
    },
    ed () {
      const cols = []
      this.table.getColumns().forEach((f, i) => {
        const def = f.getDefinition()
        if (def.field &&
            def.title != undefined &&
            def.title != 'STAT' &&
            def.title != 'INDEX' &&
            def.visible !== false) {
          const col = { field: def.field, title: def.title, idx: i }
          cols.push(col)
        }
      })

      if (this.table.getData().length > 0) {
        const tit = `${this.grid_title}_${getCurrentDateTime()}`
        axios.post(
            'http://' + this.$store.state.Hostname + ':' + this.$store.state.CommonFileServicePort + '/generateExcel',
            { data: this.table.getData(), cols }, {
              responseType: 'blob',  // 이진 데이터 요청 설정
              headers: {
                'Content-Type': 'application/json',
              },
            }).then(function (response) {
          // Blob으로부터 URL 생성
          var url = window.URL.createObjectURL(new Blob([response.data]))

          // a 태그를 이용하여 다운로드 링크 생성
          var link = document.createElement('a')
          link.href = url
          link.setAttribute('download', tit + '.xlsx')
          document.body.appendChild(link)

          // 다운로드 링크 클릭 및 제거
          link.click()
          document.body.removeChild(link)
        }).catch(function (error) {
          console.error('Error:', error)
        })
      } else {
        this.$toast.error('조회된 데이터가 없습니다.')
      }
    },
  },
}
</script>
<!-- <MonoGridComponent :grid_column="array"/>
const array = [
    { title: 'ID', field: 'id' },
    { title: 'Name', field: 'name' },
    { title: 'Age', field: 'age' },
] -->