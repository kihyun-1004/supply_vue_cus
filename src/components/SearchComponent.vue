<template>
  <div class="left">
    <template v-for="(elemt, index) in dataArray" :key="index">
      <dl v-if="elemt.type == 'text'">
        <dt><label :for="elemt.name">{{ elemt.name }}</label></dt>
        <dd><input :type="elemt.inputType || 'text'" :name="elemt.column" :placeholder="elemt.placeholder || elemt.name"
                   v-model="searchData[elemt.column]"
                   @keyup="SetEnter"></dd>
      </dl>
      <dl v-else-if="elemt.type == 'checkbox'">
        <dt>
          <label :for="elemt.name">{{ elemt.name }}</label>
        </dt>
        <dd class="checkbox">
          <input type="checkbox" name="checkbox" id="check" v-model="searchData[elemt.column]">
        </dd>
      </dl>
      <dl v-else-if="elemt.type == 'radio'">
        <dt><label :for="elemt.name">{{ elemt.name }}</label></dt>
        <dd class="radio-box" v-for="(option, idx) in elemt.options" :key="idx">
          <input type="radio" :name="elemt.column" :value="option.value" :data-idx="idx" @click="Setradio">
          <label :for="option.label" class="mg-l6">{{ option.label }}</label>
        </dd>
      </dl>
      <dl v-else-if="elemt.type == 'list'">
        <dt><label :for="elemt.name">{{ elemt.name }}</label></dt>
        <dd>
          <div class="select-wrap">
            <select class="search_component select" v-model="searchData[elemt.column]" :data-com="elemt.column">
              <option v-for="(option, idx2) in elemt.options" :key="idx2" :value="option.value">
                {{ option.label }}
              </option>
            </select>
            <span class="select-arrow"></span>
          </div>
        </dd>
      </dl>
      <dl v-else-if="elemt.type == 'date' && elemt.fromto_at == undefined">
        <dt><label :for="elemt.name">{{ elemt.name }}</label></dt>
        <dd>
          <div>
            <ul class="date-box">
              <li>
                <input type="date" id="fromDate_1" class="cal-date" v-model="searchData[elemt.column]"
                       @input="Datehandler()">
                <span class="ico-cal"></span>
                <label for="fromDate_1" class="hide">시작일</label>
              </li>
            </ul>
          </div>
        </dd>
      </dl>
      <dl v-else-if="elemt.type == 'date' && elemt.fromto_at == true">
        <dt><label :for="elemt.name">{{ elemt.name }}</label></dt>
        <dd>
          <div>
            <ul class="date-box">
              <li>
                <input type="date" id="fromDate_1" class="cal-date" v-model="searchData[elemt.column[0]]"
                       @input="Datehandler(elemt.column[0], elemt.column[1], elemt.fromto_at, 'from', elemt.period, elemt.difdt)">
                <span class="ico-cal"></span>
                <label for="fromDate_1" class="hide">시작일</label>
              </li>
              <li>&nbsp;~&nbsp;</li>
              <li>
                <input type="date" id="toDate_1" class="cal-date" v-model="searchData[elemt.column[1]]"
                       @input="Datehandler(elemt.column[0], elemt.column[1], elemt.fromto_at, 'to', elemt.period, elemt.difdt)">
                <span class="ico-cal"></span>
                <label for="toDate_1" class="hide">종료일</label>
              </li>
            </ul>
          </div>
        </dd>
      </dl>
      <dl v-else-if="elemt.type == 'month' && elemt.fromto_at == undefined">
        <dt><label :for="elemt.name">{{ elemt.name }}</label></dt>
        <dd>
          <div>
            <ul class="date-box">
              <li>
                <input type="month" id="fromDate_1" class="cal-date" v-model="searchData[elemt.column]"
                       @input="Monthhandler()">
                <label for="fromDate_1" class="hide">시작월</label>
              </li>
            </ul>
          </div>
        </dd>
      </dl>
      <dl v-else-if="elemt.type == 'month' && elemt.fromto_at == true">
        <dt><label :for="elemt.name">{{ elemt.name }}</label></dt>
        <dd>
          <div>
            <ul class="date-box">
              <li>
                <input type="month" id="fromDate_1" class="cal-date" v-model="searchData[elemt.column[0]]"
                       @input="Monthhandler(elemt.column[0], elemt.column[1], elemt.fromto_at, 'from', elemt.difdt)">
                <label for="fromDate_1" class="hide">시작월</label>
              </li>
              <li>&nbsp;~&nbsp;</li>
              <li>
                <input type="month" id="toDate_1" class="cal-date" v-model="searchData[elemt.column[1]]"
                       @input="Monthhandler(elemt.column[0], elemt.column[1], elemt.fromto_at, 'to', elemt.difdt)">
                <label for="toDate_1" class="hide">종료월</label>
              </li>
            </ul>
          </div>
        </dd>
      </dl>
      <dl v-else-if="elemt.type == 'year' && elemt.fromto_at == undefined">
        <dt><label :for="elemt.name">{{ elemt.name }}</label></dt>
        <dd>
          <div class="select-wrap">
            <select class="select" v-model="searchData[elemt.column]" :data-com="elemt.column"
                    @change="Yearhandler()">
              <option v-for="(option, idx3) in elemt.options" :key="idx3" :value="option.value">
                {{ option.label }}
              </option>
            </select>
            <span class="select-arrow"></span>
          </div>
        </dd>
      </dl>
      <dl v-else-if="elemt.type == 'year' && elemt.fromto_at == true">
        <dt><label :for="elemt.name">{{ elemt.name }}</label></dt>
        <dd>
          <div>
            <ul class="date-box">
              <li>
                <div class="select-wrap">
                  <select class="select" v-model="searchData[elemt.column[0]]" :data-com="elemt.column[0]"
                          @change="Yearhandler(elemt.column[0], elemt.column[1], elemt.fromto_at, 'from', elemt.difdt)">
                    <option v-for="(option, idx4) in elemt.options" :key="idx4" :value="option.value">
                      {{ option.label }}
                    </option>
                  </select>
                  <span class="select-arrow"></span>
                </div>
              </li>
              <li>&nbsp;~&nbsp;</li>
              <li>
                <div class="select-wrap">
                  <select class="select" v-model="searchData[elemt.column[1]]" :data-com="elemt.column[1]"
                          @change="Yearhandler(elemt.column[0], elemt.column[1], elemt.fromto_at, 'to', elemt.difdt)">
                    <option v-for="(option, idx5) in elemt.options" :key="idx5" :value="option.value">
                      {{ option.label }}
                    </option>
                  </select>
                  <span class="select-arrow"></span>
                </div>
              </li>
            </ul>
          </div>
        </dd>
      </dl>
    </template>
  </div>
  <div class="right">
    <ul>
      <li><a href="#" class="btn-search" title="조회" @click="Search"></a></li>
      <li><a href="#" class="btn-reset" title="새로고침" @click="Refsearch"></a></li>
      <li v-if="showAllSearch"><a href="#" class="btn-allsearch" id="btn_allsearch" title="상세검색"></a></li>
    </ul>
  </div>
</template>

<script>
export default {
  props: {
    menu_id: {
      default: () => '',
    },
    dataArray: {
      default: () => [],
    },
    ispop: {
      default: () => false,
    },
    form_at: {
      default: () => false,
    },
  },
  computed: {
    searchData: {
      get () { return this.$store.state.searchData[this.menu_id] || {} },
      set (newValue) {
        this.$store.commit('setSearchData', { ...this.$store.state.searchData, [this.menu_id]: newValue })
      },
    },
  },
  watch: {
    '$store.state.showAllsearch': {
      handler () {
        console.log(this.$store.state.showAllsearch)
        this.showAllSearch = this.$store.state.showAllsearch
      },
    },
  },
  async mounted () {
    await this.Refsearch()
  },
  data () {
    return {
      showAllSearch: true,
    }
  },
  methods: {
    Inittext () {
      this.$store.commit('setSearchData', { ...this.$store.state.searchData, [this.menu_id]: {} })
    },
    Initradio () {
      document.querySelectorAll('input[data-idx="0"]').forEach(e => {
        e.checked = true
        const val = e.name
        this.$store.commit('setSearchData', { [val]: e.value })
      })
    },
    Initdate () {
      //Date
      let DateArray = this.dataArray.filter(item => item.type == 'date')

      for (var d = 0; d < DateArray.length; d++) {
        let setDate = {}
        let fromDate = ''
        let toDate = this.$luxon.DateTime.now().toFormat('yyyy-MM-dd')

        if (DateArray[d].notval) {
          continue
        } else {

          if (DateArray[d].fromto_at) {
            //일, 월, 년 구분
            const defval = DateArray[d].defval

            //시작과 끝의 차이값
            const difdt = DateArray[d].difdt == undefined ? 1 : DateArray[d].difdt
            switch (defval) {
              case 'N':
                fromDate = this.$luxon.DateTime.now().minus({ days: difdt }).toFormat('yyyy-MM-dd')
                break
              case 'W':
                fromDate = this.$luxon.DateTime.now().minus({ days: difdt * 7 }).toFormat('yyyy-MM-dd')
                break
              case 'M':
                fromDate = this.$luxon.DateTime.now().minus({ months: difdt }).toFormat('yyyy-MM-dd')
                break
              case 'Y':
                fromDate = this.$luxon.DateTime.now().minus({ years: difdt }).toFormat('yyyy-MM-dd')
                break
              default:
                return
            }

            setDate = {
              ...this.$store.state.searchData[this.menu_id],
              [DateArray[d].column[0]]: fromDate, [DateArray[d].column[1]]: toDate,
            }
          } else {
            let nDate = this.$luxon.DateTime.now().toFormat('yyyy-MM-dd')
            setDate = { ...this.$store.state.searchData[this.menu_id], [DateArray[d].column]: nDate }
          }

          this.$store.commit('setSearchData', { ...this.$store.state.searchData, [this.menu_id]: setDate })
        }
      }

      //Month
      let MonthArray = this.dataArray.filter(item => item.type == 'month')
      for (var m = 0; m < MonthArray.length; m++) {
        let setMonth = {}
        let fromMonth = ''
        let toMonth = this.$luxon.DateTime.now().toFormat('yyyy-MM')

        if (MonthArray[m].defval) {
          toMonth = this.$luxon.DateTime.fromFormat(MonthArray[m].defval, 'yyyy-MM').toFormat('yyyy-MM');
        }

        if (MonthArray[m].notval) {
          continue
        } else {
          if (MonthArray[m].fromto_at) {
            const difdt = MonthArray[m].difdt == undefined ? 1 : MonthArray[m].difdt
            fromMonth = this.$luxon.DateTime.now().minus({ months: difdt }).toFormat('yyyy-MM')

            setMonth = {
              ...this.$store.state.searchData[this.menu_id],
              [MonthArray[m].column[0]]: fromMonth, [MonthArray[m].column[1]]: toMonth,
            }
          } else {
            setMonth = { ...this.$store.state.searchData[this.menu_id], [MonthArray[m].column]: toMonth }
          }
        }

        this.$store.commit('setSearchData', { ...this.$store.state.searchData, [this.menu_id]: setMonth })
      }

      //Year
      let YearArray = this.dataArray.filter(item => item.type == 'year')
      let Yearlist = []
      const Syear = this.$luxon.DateTime.now().minus({ years: 10 }).toFormat('yyyy')
      const Eyear = this.$luxon.DateTime.now().plus({ years: 10 }).toFormat('yyyy')

      for (var year = Syear; year <= Eyear; year++) {
        Yearlist.push({ label: year, value: year })
      }

      for (var y = 0; y < YearArray.length; y++) {
        let setYear = {}
        let fromYear = ''
        let toYear = this.$luxon.DateTime.now().toFormat('yyyy')
        YearArray[y].options = Yearlist

        if (YearArray[y].notval) {
          continue
        } else {
          if (YearArray[y].fromto_at) {
            const difdt = YearArray[y].difdt == undefined ? 1 : YearArray[y].difdt
            fromYear = this.$luxon.DateTime.now().minus({ years: difdt }).toFormat('yyyy')
            setYear = {
              ...this.$store.state.searchData[this.menu_id],
              [YearArray[y].column[0]]: fromYear, [YearArray[y].column[1]]: this.$luxon.DateTime.now().toFormat('yyyy'),
            }
          } else {
            setYear = { ...this.$store.state.searchData[this.menu_id], [YearArray[y].column]: toYear }
          }
        }
        this.$store.commit('setSearchData', { ...this.$store.state.searchData, [this.menu_id]: setYear })
      }
    },
    //조회
    Search () {
      // 빈 문자열을 null로 변환하여 DECIMAL 컬럼 에러 방지
      const processedSearchData = { ...this.searchData }
      Object.keys(processedSearchData).forEach(key => {
        if (processedSearchData[key] === '') {
          processedSearchData[key] = null
        }
      })

      // 처리된 데이터로 검색 데이터 업데이트
      this.$store.commit('setSearchData', { ...this.$store.state.searchData, [this.menu_id]: processedSearchData })

      if (this.ispop) {
        this.$store.commit('setPBC', { TYPE: 'Q', DT: new Date() })
      }
      if (this.form_at) {
        this.$store.commit('setBC', { TYPE: 'Q', DT: new Date() })
      } else {
        this.$store.commit('setBC', { TYPE: 'Q', DT: Math.random() })
      }
    },
    //초기화
    async Refsearch () {
      this.Inittext()
      this.Initdate()   // Inittext() 호출 후 Initdate()를 호출해야 날짜 설정이 안지워짐
      this.Initradio()
      this.Setcombobox()
      this.$store.commit('setBC', { TYPE: 'Q', DT: new Date(), form_at: this.form_at })
    },
    //Enter 이벤트 처리
    SetEnter (e) {
      if (e.keyCode === 13) this.Search()
    },
    Setcombobox () {
      document.querySelectorAll('.search_component').forEach(e => {
        console.log('Setcombobox' + '  ' + e)
        const userinfo = JSON.parse(sessionStorage.getItem('userInfo'))
        let listArray = this.dataArray.filter(item => item.type === 'list')
        if (listArray.length > 0) {
          listArray.forEach(async data => {

            // 하드코딩된 옵션이 있으면 서버 호출 건너뛰기
            // if (data.options && data.options.length > 0 && (typeof data.options[0] === 'string' ||
            //         (data.options[0] && data.options[0].label && data.options[0].value))) {
            if (
                data.options &&
                data.options.length > 0 &&
                (
                    typeof data.options[0] === 'string' ||
                    (
                        typeof data.options[0] === 'object' &&
                        'label' in data.options[0] &&
                        'value' in data.options[0]
                    )
                )
            ) {

              // 이미 객체 형태인지 확인
              let Transdata
              if (typeof data.options[0] === 'string') {
                // 문자열 배열을 객체 배열로 변환
                Transdata = data.options.map(item => ({ value: item, label: item }))
              } else {
                // 이미 객체 형태인 경우 그대로 사용
                Transdata = data.options
              }

              // Vue 반응성을 위해 배열을 직접 수정
              data.options.splice(0, data.options.length, ...Transdata)

              const Newdata = { [data.column]: data.options[0].value }
              // console.log('Using hardcoded options:', Newdata)
              const Curdata = this.$store.state.searchData[this.menu_id]
              const Updatedata = {
                ...this.$store.state.searchData, [this.menu_id]: Curdata ? { ...Curdata, ...Newdata } : Newdata,
              }

              this.$store.commit('setSearchData', Updatedata)
            } else {
              // 기존 서버 호출 로직
              const retdata = await this.$http.post(
                  'http://' + this.$store.state.Hostname + ':' + this.$store.state.SupplyGatewayPort + '/common/COMMCD',
                  { CMPNY_ID: userinfo.cmpny_id, MJR_CODE: data.column, ALL_AT: data.all_at })
              new Promise((resolve) => {
                resolve(retdata)

                const Transdata = retdata.data.map(item => ({ value: item.CODE, label: item.NAME }))
                // Vue 반응성을 위해 배열을 직접 수정
                data.options.splice(0, data.options.length, ...Transdata)

                const Newdata = { [data.column]: data.options[0].value }
                // console.log('Using server options:', Newdata)
                const Curdata = this.$store.state.searchData[this.menu_id]
                const Updatedata = {
                  ...this.$store.state.searchData, [this.menu_id]: Curdata ? { ...Curdata, ...Newdata } : Newdata,
                }

                this.$store.commit('setSearchData', Updatedata)
              })
            }
          })
        }
      })
    },
    Setradio (e) {
      const setVal = e.target.name
      this.$store.commit('setSearchData', { ...this.searchData, [this.menu_id]: { [setVal]: e.target.value } })
    },

    // period 존재 시 : 최대 조회기간 => period , 종료날짜 보다 클경우 => enddate= startdate + period
    Datehandler (from, to, fromto_at, dtype, period, difdt) {
      const fdate = this.$luxon.DateTime.fromISO(this.searchData[from])
      const tdate = this.$luxon.DateTime.fromISO(this.searchData[to])
      const gperiod = period == undefined ? 0 : period

      if (fromto_at) {
        if (dtype == 'from') {
          const fromdifdate = fdate.diff(tdate, 'days').days

          // period는 from에만 비교
          if (fromdifdate > 0 && fromdifdate > gperiod) {
            this.$toast.warning('<p>제한</p><p class="detail">최대 조회 기간은 ' + gperiod + '일 입니다.</p>')
          } else if (fromdifdate > 0) {
            this.$toast.warning('<p>제한</p><p class="detail">시작 날짜가 종료 날짜보다 클수 없습니다.</p>')
            // from (오늘일자 - difdt) 과 to는 오늘일자
            this.searchData[from] = this.$luxon.DateTime.now().
                minus({ days: difdt == undefined ? 1 : difdt }).
                toFormat('yyyy-MM-dd')
            this.searchData[to] = this.$luxon.DateTime.now().toFormat('yyyy-MM-dd')
          }
        } else if (dtype == 'to') {
          const todifdate = tdate.diff(fdate, 'days').days

          if (todifdate < 0) {
            this.$toast.warning('<p>제한</p><p class="detail">종료 날짜가 시작 날짜보다 작을수 없습니다.</p>')
            // from (오늘일자 - difdt) 과 to는 오늘일자
            this.searchData[from] = this.$luxon.DateTime.now().
                minus({ days: difdt == undefined ? 1 : difdt }).
                toFormat('yyyy-MM-dd')
            this.searchData[to] = this.$luxon.DateTime.now().toFormat('yyyy-MM-dd')
          }
        }

        return
      }
    },
    Monthhandler (from, to, fromto_at, dtype, difdt) {
      const fmonth = this.$luxon.DateTime.fromISO(this.searchData[from])
      const tmonth = this.$luxon.DateTime.fromISO(this.searchData[to])

      if (fromto_at) {

        if (dtype == 'from') {
          const fromdifmonth = fmonth.diff(tmonth, 'months').months

          // period는 from에만 비교
          if (fromdifmonth > 0) {
            this.$toast.warning('<p>제한</p><p class="detail">시작 월이 종료 월보다 클수 없습니다.</p>')
            this.searchData[from] = this.$luxon.DateTime.now().
                minus({ months: difdt == undefined ? 1 : difdt }).
                toFormat('yyyy-MM')
            this.searchData[to] = this.$luxon.DateTime.now().toFormat('yyyy-MM')
          }
        } else if (dtype == 'to') {
          const todifmonth = tmonth.diff(fmonth, 'months').months

          if (todifmonth < 0) {
            this.$toast.warning('<p>제한</p><p class="detail">종료 월이 시작 월보다 작을수 없습니다.</p>')
            this.searchData[from] = this.$luxon.DateTime.now().
                minus({ months: difdt == undefined ? 1 : difdt }).
                toFormat('yyyy-MM')
            this.searchData[to] = this.$luxon.DateTime.now().toFormat('yyyy-MM')
          }
        }

        return
      }
    },
    Yearhandler (from, to, fromto_at, dtype, difdt) {
      const fyear = this.$luxon.DateTime.fromISO(this.searchData[from])
      const tyear = this.$luxon.DateTime.fromISO(this.searchData[to])

      if (fromto_at) {
        if (dtype == 'from') {
          const fromdifyear = fyear.diff(tyear, 'years').years

          //period는 from에서만 비교
          if (fromdifyear > 0) {
            this.$toast.warning('<p>제한</p><p class="detail">시작 년도가 종료 년도보다 클수 없습니다.</p>')
            this.searchData[from] = this.$luxon.DateTime.now().
                minus({ years: difdt == undefined ? 1 : difdt }).
                toFormat('yyyy')
            this.searchData[to] = this.$luxon.DateTime.now().toFormat('yyyy')
          }
        } else if (dtype == 'to') {
          const todifyear = tyear.diff(fyear, 'years').years

          if (todifyear < 0) {
            this.$toast.warning('<p>제한</p><p class="detail">종료 년도가 시작 년도보다 작을수 없습니다.</p>')
            this.searchData[from] = this.$luxon.DateTime.now().
                minus({ years: difdt == undefined ? 1 : difdt }).
                toFormat('yyyy')
            this.searchData[to] = this.$luxon.DateTime.now().toFormat('yyyy')
          }
        }

        return
      }
    },
  },
}
</script>