<template>
  <!-- LNB  -->
  <div class="lnb-wrap" v-if="isAuthenticated">
    <div class="lnb-tab" id="lnb-tab-wrap">
      <ul class="tab-box" id="tab">
        <li class="tab01 on" data-tab="tab-1" @click="switchTab('tab-1')">
          <a href="#a" class="" title="전체메뉴"></a>
        </li>
        <li class="tab02" data-tab="tab-2" @click="switchTab('tab-2')">
          <a href="#a" class="" title="즐겨찾기"></a>
        </li>
        <li class="tab03" data-tab="tab-3" @click="switchTab('tab-3')">
          <a href="#a" class="" title="메뉴검색"></a>
        </li>
        <li class="tab04">
          <a href="#a" class="" title="메뉴 전체열기"></a>
        </li>
      </ul>
    </div>
    <div class="lnb-tab-cont-wrap" id="lnb-tab-cont-wrap">
      <div class="left-menu tab-cont tab-cont01 on" id="tab-1">
        <nav class="nav">
          <div class="lnb-menu">
            <ul class="dep1" ref="zzzz"></ul>
          </div>
        </nav>
      </div>
      <div class="tab-cont tab-cont02" id="tab-2">
        <p class="tit">즐겨찾기</p>
        <div class="star-list">
          <ul id="bookmarkList">
            <li>
              <span>1</span>
              <a href="#a" title="페이지명">페이지명</a>
            </li>
            <li>
              <span>2</span>
              <a href="#a" title="페이지명">페이지명</a>
            </li>
          </ul>
        </div>
      </div> <!-- //tab-cont02 -->
      <div class="tab-cont tab-cont03" id="tab-3">
        <div class="lnb-menu-search">
          <input
              type="text"
              name="menuSearch"
              id="menuSearchInput"
              class=""
              placeholder="메뉴검색"
              v-model="searchKeyword"
              @input="searchMenu"
              @keyup.enter="performSearch"
          >
          <label for="menuSearchInput" class="hide">메뉴검색</label>
          <a href="#a" class="btn-search" title="검색" @click="performSearch"></a>
        </div>
        <div class="result-wrap" v-if="searchResults.length > 0 || searchKeyword">
          <p class="result-txt" v-if="searchKeyword">
            <span>'{{ searchKeyword }}'</span>에<br> 대한 메뉴검색 결과입니다.
          </p>
          <ul>
            <li v-for="(result, index) in searchResults" :key="index">
              <span class="num">{{ index + 1 }}</span>
              <a
                  href="#"
                  :title="result.name"
                  @click="moveToSearchResult(result)"
                  class="search-result-item"
              >
                {{ result.name }}
              </a>
            </li>
          </ul>
          <p v-if="searchKeyword && searchResults.length === 0" class="no-result">
            검색 결과가 없습니다.
          </p>
        </div>
      </div> <!-- //tab-cont03 -->
    </div> <!-- //tab-cont-wrap -->
    <a class="btn-lnb-open on" href="#a" title="lnb 버튼"></a>
  </div>
</template>


<script>
import axios from 'axios'
import * as tree from '@/assets/js/tree.js'

export default {
  name: 'Left-sidebar',
  computed: {
    /** 로그인 확인 */
    isAuthenticated () {
      return this.$store.getters.isAuthenticated
    },
  },
  data () {
    return {
      list: '',
      html: '',
      bookMarkHTML: '',
      searchKeyword: '',
      searchResults: [],
      allMenuItems: [],
    }
  },
  mounted () {
    this.initTree()
    this.bookMarkMenu()
  },
  methods: {
    logout () {
      this.$store.dispatch('logout')
      this.$router.push('/login')
    },
    async movePage (url, title, component, folderName) {
      const nArr = []
      this.$router.options.routes.forEach((r) => {
        nArr.push(r.name)
      })
      if (!nArr.includes(component)) {
        return
      }

      var map = []
      map.push({ url: url, title: title, component: component, folderName: folderName })
      var tabs = JSON.parse(sessionStorage.getItem('tabItem'))

      try {
        if (tabs == null) {
          // 탭 이벤트를 먼저 발행하고 약간의 지연 후 라우터 이동
          this.emitter.emit('addTab', map)
          await this.$nextTick()
          await this.$router.push(url)
        } else {
          if (tabs.length >= 10000) {
            // 같은 값을 가진 객체가 있는지 검사
            const isDuplicate = tabs.some(tab => tab.value === url)
            if (isDuplicate) {
              this.emitter.emit('addTab', map)
              await this.$nextTick()
              await this.$router.push(url)
            } else {
              this.$toast.error('<p>경고</p><p class="detail">더 이상 탭을 추가 할 수 없습니다.</p>')
            }
          } else {
            this.emitter.emit('addTab', map)
            await this.$nextTick()
            await this.$router.push(url)
          }
        }

        // 라우터 이동 후 화면 갱신을 위한 추가 처리
        await this.$nextTick()

      } catch (error) {
        console.error('페이지 이동 중 오류 발생:', error)
        this.$toast.error('<p>오류</p><p class="detail">페이지 이동 중 문제가 발생했습니다.</p>')
      }
    },
    blockPage () {
      this.$toast.warning('<p>제한</p><p class="detail">작업중인 페이지 입니다.</p>')
    },
    async getTreeData () {
      const DataArray = []
      let tc
      const userinfo = JSON.parse(sessionStorage.getItem('userInfo'))
      const CMPNY_ID = userinfo.cmpny_id // 회사 아이디는 우선 0000 추후 변경
      const EMPLYR_ID = userinfo.emplyr_id
      const res = await axios.post(
          'http://' + this.$store.state.Hostname + ':' + this.$store.state.SupplyGatewayPort + '/getRoutes',
          { CMPNY_ID: CMPNY_ID, EMPLYR_ID: EMPLYR_ID })
      //순번으로 정렬
//     const sortres = res.data.sort((a, b) => a.SN - b.SN)  // 기존코드(SN으로 정렬)

      //커스텀 정렬
      const sortres = res.data.sort((a, b) => {
        // 특정 메뉴를 우선순위로 배치
        const priorityMenus = ['SD', 'MM'] // 우선순위 메뉴 ID들 (SD : 영업정보, MM : 구매자재정보)
        const aPriority = priorityMenus.indexOf(a.MENU_ID)
        const bPriority = priorityMenus.indexOf(b.MENU_ID)

        if (aPriority !== -1 && bPriority !== -1) {
          return aPriority - bPriority
        } else if (aPriority !== -1) {
          return -1
        } else if (bPriority !== -1) {
          return 1
        }

        return a.SN - b.SN // 기본적으로는 SN으로 정렬
      })

      sessionStorage.setItem('menuList', JSON.stringify(sortres))
      sortres.forEach((r, i) => {
        const obj = {
          id: r.MENU_ID,
          name: r.MENU_NM,
          // pId: r.UPPER_MENU_ID == undefined ? null : r.UPPER_MENU_ID,
          pId: !r.UPPER_MENU_ID ? null : r.UPPER_MENU_ID,
          menu: r.MENU_SE,
          idx: r.SN,
          sc: r.SCRIN_COURS,
        }
        DataArray.push(obj)
        if (i == (res.data.length - 1)) {
          tc = tree.convertToResArray(DataArray, null)
        }
      })
      this.list = tc.children
      // 검색을 위해 전체 메뉴 아이템 수집
      console.log(tc.children);
      this.collectAllMenuItems(this.list)
    },
    setTree (list) {
      list.forEach((item) => {
            if (item.lev == 2) {
              this.html += `<li class="dep1-1">`
            } else if (item.lev != 1 && item.menu == 'P') {
              this.html += `<li class="no-bg">`
            } else if (item.lev != 1 && item.menu == 'M') {
              this.html += `<li class="">`
            }
            if (item.lev != 1) {
              this.html += `<a class="${item.menu == 'M'
                  ? 'menu'
                  : 'prog'} ${item.id}" href="#" data-name="${item.name}" data-sc="${item.sc}" data-si="${item.si}" data-folder="${item.folder}">${item.name}</a>`
            }
            if (item.children && item.children.length > 0) {
              this.html += `<ul class="dep${item.lev}">`
              this.setTree(item.children)
              this.html += `</ul>`
            }
            this.html += `</li>`
          },
      )
    },
    async initTree () {
      await this.getTreeData()
      if (Object.keys(this.list).length > 0) {
        this.setTree(this.list)
      }
      // document.querySelector("#zzzz").innerHTML = this.html;
      this.$refs.zzzz.innerHTML = this.html
      this.html = ''

      // 기존 이벤트 리스너 제거 (중복 방지)
      document.querySelectorAll('.prog').forEach((p) => {
        p.removeEventListener('click', this.handleMenuClick)
      })

      // 새로운 이벤트 리스너 추가
      document.querySelectorAll('.prog').forEach((p) => {
        p.addEventListener('click', this.handleMenuClick.bind(this))
      })
    },

    /**
     * 메뉴 클릭 이벤트 핸들러 (분리된 메서드)
     */
    async handleMenuClick (e) {
      e.preventDefault()

      // 클릭된 요소의 정보 저장
      const clickedElement = e.target
      const clickedSi = clickedElement.dataset.si

      // 현재 활성화된 탭의 메뉴 하이라이트 제거
      this.removeCurrentTabMenuHighlight()

      // 동일한 상위 메뉴 클릭 시 토글 처리
      if (this.isSameParentMenuClicked(clickedElement)) {
        this.toggleParentMenu(clickedElement)
        return // 페이지 이동하지 않고 종료
      }

      // 모든 메뉴 상태를 완전히 초기화
      this.forceClearAllParentMenus()

      // 클릭된 요소만 하이라이트
      clickedElement.classList.add('on')

      // 새로운 메뉴 클릭 시 상위 메뉴 상태 관리
      this.manageParentMenuForNewClick(clickedElement)

      // 페이지 이동
      if (clickedElement.dataset.name == '디자인 템플릿') {
        await this.movePage('/' + this.$route.params.cmpny_id + '/testVie', '디자인 템플릿', 'TestView')
      } else {
        await this.movePage('/' + this.$route.params.cmpny_id + clickedElement.dataset.sc, clickedElement.dataset.name,
            clickedElement.dataset.si, clickedElement.dataset.folder)
      }

      // 스토어에 현재 페이지 정보 저장
      this.$store.commit('setMovePage', clickedSi)
    },

    /**
     * 동일한 상위 메뉴가 클릭되었는지 확인
     */
    isSameParentMenuClicked (clickedElement) {
      // 클릭된 요소가 상위 메뉴인지 확인
      const parentLi = clickedElement.closest('li')
      if (!parentLi || !parentLi.classList.contains('dep1-1')) {
        return false
      }

      // 현재 열려있는 상위 메뉴 확인
      const currentlyOpenParent = document.querySelector('.dep1 > li.on')
      if (!currentlyOpenParent) {
        return false
      }

      // 동일한 상위 메뉴인지 확인
      return currentlyOpenParent === parentLi
    },

    /**
     * 상위 메뉴 토글 (열기/닫기)
     */
    toggleParentMenu (clickedElement) {
      const parentLi = clickedElement.closest('li')
      if (parentLi) {
        // 현재 상태가 열려있으면 닫기
        if (parentLi.classList.contains('on')) {
          parentLi.classList.remove('on')
          // 하위 메뉴들의 하이라이트도 제거
          const childMenus = parentLi.querySelectorAll('.prog.on, .menu.on')
          childMenus.forEach(menu => {
            menu.classList.remove('on')
          })
        } else {
          // 닫혀있으면 열기
          parentLi.classList.add('on')
        }
      }
    },

    /**
     * 현재 활성화된 탭의 메뉴 하이라이트 제거
     */
    removeCurrentTabMenuHighlight () {
      try {
        // 현재 활성화된 탭 정보 가져오기 (안전한 파싱)
        const tabItemStr = sessionStorage.getItem('tabItem')
        if (!tabItemStr) {
          return // tabItem이 없으면 조기 종료
        }

        const currentTabs = JSON.parse(tabItemStr)
        if (!currentTabs || !Array.isArray(currentTabs) || currentTabs.length === 0) {
          return // 유효하지 않은 데이터면 조기 종료
        }

        const currentTab = currentTabs[currentTabs.length - 1] // 가장 최근 탭
        if (currentTab && currentTab.component) {
          // 현재 탭에 해당하는 메뉴의 하이라이트 제거
          const currentMenu = document.querySelector(`.prog[data-si="${currentTab.component}"]`)
          if (currentMenu) {
            currentMenu.classList.remove('on')

            // 현재 메뉴가 속한 상위 메뉴의 상태도 완전히 초기화
            this.clearParentMenuState(currentMenu)
          }
        }
      } catch (error) {
        console.warn('removeCurrentTabMenuHighlight 에러:', error)
        // 에러가 발생해도 계속 진행
      }

      // 추가로 모든 상위 메뉴 상태를 강제로 초기화
      this.forceClearAllParentMenus()
    },

    /**
     * 모든 상위 메뉴 상태를 강제로 초기화
     */
    forceClearAllParentMenus () {
      // 모든 상위 메뉴의 상태를 강제로 제거
      const allParentMenus = document.querySelectorAll('.dep1 > li')
      allParentMenus.forEach((element) => {
        element.classList.remove('on')
      })

      // 모든 하위 메뉴의 하이라이트도 제거
      const allChildMenus = document.querySelectorAll('.prog.on, .menu.on')
      allChildMenus.forEach((element) => {
        element.classList.remove('on')
      })

      // 추가 확인: 모든 'on' 클래스를 가진 메뉴 요소 제거
      const allOnElements = document.querySelectorAll('.on')
      allOnElements.forEach((element) => {
        if (element.closest('.dep1') || element.closest('.dep2') || element.closest('.dep3')) {
          element.classList.remove('on')
        }
      })
    },

    /**
     * 현재 메뉴가 속한 상위 메뉴의 상태를 완전히 초기화
     */
    clearParentMenuState (currentMenu) {
      // 현재 메뉴가 속한 상위 메뉴 찾기
      const parentLi = currentMenu.closest('li')
      if (parentLi) {
        const parentMenu = parentLi.closest('.dep1 > li')
        if (parentMenu) {
          // 해당 상위 메뉴의 상태를 완전히 초기화
          parentMenu.classList.remove('on')

          // 해당 상위 메뉴 내의 모든 하위 메뉴 하이라이트도 제거
          const allChildMenus = parentMenu.querySelectorAll('.prog.on, .menu.on')
          allChildMenus.forEach(menu => {
            menu.classList.remove('on')
          })
        }
      }
    },

    /**
     * 현재 메뉴가 속한 상위 메뉴의 상태 관리
     */
    manageParentMenuState (currentMenu) {
      // 현재 메뉴가 속한 상위 메뉴 찾기
      const parentLi = currentMenu.closest('li')
      if (parentLi) {
        const parentMenu = parentLi.closest('.dep1 > li')
        if (parentMenu) {
          // 상위 메뉴에 다른 활성 메뉴가 있는지 확인
          const activeChildMenus = parentMenu.querySelectorAll('.prog.on, .menu.on')
          if (activeChildMenus.length === 0) {
            // 활성 메뉴가 없으면 상위 메뉴 닫기
            parentMenu.classList.remove('on')
          }
        }
      }
    },

    /**
     * 모든 메뉴 하이라이트 제거 (중앙화된 메서드)
     */
    clearAllMenuHighlights () {
      // 방법 1: 모든 메뉴 요소에서 'on' 클래스 제거
      const allMenuElements = document.querySelectorAll('.prog, .menu')
      allMenuElements.forEach((element) => {
        element.classList.remove('on')
      })

      // 방법 2: 현재 하이라이트된 모든 요소에서 'on' 클래스 제거
      const highlightedElements = document.querySelectorAll('.prog.on, .menu.on')
      highlightedElements.forEach((element) => {
        element.classList.remove('on')
      })

      // 방법 3: 모든 상위 메뉴의 열림 상태를 완전히 제거 (핵심!)
      const allParentMenus = document.querySelectorAll('.dep1 > li')
      allParentMenus.forEach((element) => {
        element.classList.remove('on')
      })

      // 방법 4: 모든 하위 메뉴의 열림 상태도 제거
      const childMenuElements = document.querySelectorAll('.dep2 > li.on, .dep3 > li.on')
      childMenuElements.forEach((element) => {
        element.classList.remove('on')
      })

      // 방법 5: 강제로 모든 'on' 클래스를 가진 메뉴 요소에서 제거
      const allOnElements = document.querySelectorAll('.on')
      allOnElements.forEach((element) => {
        if (element.classList.contains('prog') || element.classList.contains('menu') ||
            element.closest('.dep1') || element.closest('.dep2') || element.closest('.dep3')) {
          element.classList.remove('on')
        }
      })
    },

    /**
     * 새로운 메뉴 클릭 시 상위 메뉴 상태 관리
     */
    manageParentMenuForNewClick (clickedElement) {
      // 클릭된 메뉴가 속한 상위 메뉴 찾기
      const parentLi = clickedElement.closest('li')
      if (parentLi) {
        const parentMenu = parentLi.closest('.dep1 > li')
        if (parentMenu) {
          // 해당 상위 메뉴를 열고, 다른 상위 메뉴들은 닫기
          const allParentMenus = document.querySelectorAll('.dep1 > li')
          allParentMenus.forEach(menu => {
            if (menu === parentMenu) {
              menu.classList.add('on')
            } else {
              menu.classList.remove('on')
            }
          })
        }
      }
    },

    /**
     * 특정 메뉴만 하이라이트 (다른 모든 메뉴는 제거)
     */
    highlightOnlyThisMenu (targetElement) {
      // 먼저 모든 하이라이트 제거
      this.forceClearAllParentMenus()

      // 지정된 요소만 하이라이트
      if (targetElement) {
        targetElement.classList.add('on')
      }
    },
    async bookMarkMenu () {
      this.bookMarkHTML = ''
      const bookmarkData = JSON.parse(sessionStorage.getItem('bookMarkData'))
      bookmarkData.forEach(r => {
        var folderName = r.MENU_ID.replace('/', '').slice(0, 3)
        if (r.BKMK_AT == 'Y') {
          this.bookMarkHTML += '<li>'
          this.bookMarkHTML += '<span>' + r.SN + '</span>'
          this.bookMarkHTML += `<a class="bookmarkMenu" href="#" data-name="${r.MENU_NM}" data-sc="${r.SCRIN_COURS}" data-si="${r.MENU_ID}" data-folder="${folderName}">${r.MENU_NM}</a>`
        }
      })
      document.querySelector('#bookmarkList').innerHTML = this.bookMarkHTML
      document.querySelectorAll('.bookmarkMenu').forEach((p) => {
        p.addEventListener('click', async (e) => {
          e.preventDefault()

          // 페이지 이동
          await this.movePage('/' + this.$route.params.cmpny_id + e.target.dataset.sc, e.target.dataset.name,
              e.target.dataset.si, e.target.dataset.folder)

          // 스토어에 현재 페이지 정보 저장
          this.$store.commit('setMovePage', e.target.dataset.si)
        })
      })
    },

    /**
     * 전체 메뉴 아이템을 수집하여 검색용 배열에 저장
     */
    collectAllMenuItems (items) {
      items.forEach(item => {
        // 검색 가능한 메뉴 아이템 수집
        if (item.menu === 'P' && item.sc && item.name) {
          this.allMenuItems.push({
            id: item.id,
            name: item.name,
            sc: item.sc,
            si: item.id,
            folder: item.id.replace('/', '').slice(0, 3),
          })
        }
        // 하위 메뉴가 있으면 재귀적으로 수집
        if (item.children && item.children.length > 0) {
          this.collectAllMenuItems(item.children)
        }
      })
    },

    /**
     * 메뉴 검색 수행
     */
    searchMenu () {
      console.log('검색 실행:', this.searchKeyword)
      this.searchResults = []
      if (this.searchKeyword.trim().length > 0) {
        const keyword = this.searchKeyword.toLowerCase().trim()
        console.log('검색 키워드:', keyword)
        console.log('검색 대상 아이템 수:', this.allMenuItems.length)

        this.allMenuItems.forEach(item => {
          if (item.name && item.name.toLowerCase().includes(keyword)) {
            this.searchResults.push(item)
          }
        })
        // 검색 결과를 이름 순으로 정렬
        this.searchResults.sort((a, b) => a.name.localeCompare(b.name))
        console.log('검색 결과:', this.searchResults)
      }
    },

    /**
     * 검색 버튼 클릭 또는 엔터키 입력 시 검색 수행
     */
    performSearch () {
      if (this.searchKeyword.trim().length > 0) {
        this.searchMenu()
      }
    },

    /**
     * 검색 결과 클릭 시 해당 페이지로 이동
     */

    async moveToSearchResult (result) {
      if (result.sc) {
        // 현재 활성화된 탭의 메뉴 하이라이트 제거
        this.removeCurrentTabMenuHighlight()

        // 페이지 이동
        await this.movePage('/' + this.$route.params.cmpny_id + result.sc, result.name, result.si, result.folder)

        // 스토어에 현재 페이지 정보 저장
        this.$store.commit('setMovePage', result.si)

        // 잠시 후 해당 메뉴에만 하이라이트 추가
        setTimeout(() => {
          // 모든 메뉴 상태를 완전히 초기화
          this.forceClearAllParentMenus()

          const targetMenu = document.querySelector(`.prog[data-si="${result.si}"]`)
          if (targetMenu) {
            targetMenu.classList.add('on')
            this.manageParentMenuForNewClick(targetMenu)
          }
        }, 100)
      }
    },

    /**
     * 탭 전환 처리
     */
    switchTab (tabId) {
      console.log('switchTab 호출:', tabId)
      // 모든 탭 비활성화
      const tabItems = document.querySelectorAll('.tab-box li')
      const tabContents = document.querySelectorAll('.tab-cont')

      tabItems.forEach(item => item.classList.remove('on'))
      tabContents.forEach(content => content.classList.remove('on'))

      // 클릭된 탭 활성화
      const clickedTab = document.querySelector(`[data-tab="${tabId}"]`)
      if (clickedTab) {
        clickedTab.classList.add('on')
      }

      // 해당 탭 콘텐츠 활성화
      const targetContent = document.getElementById(tabId)
      if (targetContent) {
        targetContent.classList.add('on')
      }
    },
  },
  watch: {
    '$store.state.bookMark': {
      handler () {
        this.bookMarkMenu()
      },
    },
  },
}
</script>

<style>
/* 구매/자재정보 메뉴에만 하단 줄 적용 */
.lnb-wrap a[data-name="구매/자재정보"] {
  border-bottom: 0.3px solid rgb(230, 230, 230) !important;
  box-shadow: 0 2px 3px rgba(0, 0, 0, 0.05) !important;
}
</style>