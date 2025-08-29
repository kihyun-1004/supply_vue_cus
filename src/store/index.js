import axios from 'axios';
import { createStore } from 'vuex';
const storedAuth = JSON.parse(sessionStorage.getItem('isAuthenticated'));

const store = createStore({
  state: {
    BC: '', // 버튼 클릭
    FG: {}, // 그리드 포커스
    PC: '', // 팝업 클릭
    PBC: '', //팝업 버튼 감지
    POC: '', // 팝업 감지 
    RC: '', // 그리드 로우 클릭
    DV: {}, // 그리드 행 추가 시 기본 데이터
    OK: '', //수행 감지
    RN: '', // TreeComponent click한 RowNum 값 저장 
    FM:[], //공통코드 formatter Params
    isAuthenticated: storedAuth !== null ? storedAuth : false,
    menuList: {},
    gridData_Y: [], // 그리드 데이터 
    gridData_N: [], // 그리드 데이터
    searchData: {}, // 검색 데이터
    popupData:[], // 팝업 데이터
    logStatus: '', //로그 저장
    formData: {}, //공지사항 form data
    FileUp: '', // 파일 업로드 저장 감지
    // Hostname: window.location.hostname == "127.0.0.1" || window.location.hostname == "localhost"? "127.0.0.1" : window.location.hostname, // ip 데이터
    Hostname: "192.168.0.12",
    SupplyGatewayPort: window.location.hostname == "220.92.117.221" ? 28000 : 8000,
    CollectGatewayPort: window.location.hostname == "220.92.117.221" ? 26900 : 6900,
    CommonFileServicePort: window.location.hostname == "220.92.117.221" ? 28181 : 8181,
    bookMark : '', //즐겨찾기
    movePage : '',
    showAllsearch: true,
    currentTabTitle: '',
    cmpny_nm: '' // 회사명 추가 (8/7)
  },
  mutations: {
    setIsAuthenticated(state, isAuthenticated) {
      state.isAuthenticated = isAuthenticated;
    },
    setMenuList(state, value) { // 로그인 한 사용자의 메뉴권한 리스트
      state.menuList = value;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.cmpny_nm = ''; // 회사명 초기화
      sessionStorage.removeItem('isAuthenticated'); // 로그아웃 시 세션 스토리지에서 제거
    },
    setGridData_Y(state, value) {
      state.gridData_Y = value;
    },
    setGridData_N(state, value) {
      state.gridData_N = value;
    },
    setSearchData(state, value) {
      state.searchData = value;
    },
    setPopupData(state, value) {
      state.popupData = value;
    },
    setHostName(state, value){
      state.Hostname = value
    },
    setBookMark(state, value){
      state.bookMark = value
    },
    ////버튼 영역
    setBC(state, value){ // 조회, 저장, 삭제 등등
      state.BC = value
    },
    setFG(state, value) {
      state.FG.focus = value;
    },
    setFGT(state, value) {
      state.FG.table = value;
    },
    setPC(state, value) {
      state.PC = value;
    },
    setPOC(state, value) {
      state.POC = value;
    },
    setRC(state, value) {
      state.RC = value;
    },
    setDV(state, value) {
      state.DV = value;
    },
    setOK(state, value) {
      state.OK = value;
    },
    setlogStatus(state, value) {
      state.logStatus = value;
    },
    setRN(state, value) {
      state.RN = value;
    },
    setFM(state, value) {
      state.FM = value;
    },
    setPBC(state, value) {
      state.PBC = value;
    },
    //공지사항 구분
    setFormData(state, value) {
      state.formData = value;
    },
    //파일 업로드 
    setFileUp(state, value) {
      state.FileUp = value;
    },
    setMovePage(state, value){
      state.movePage = value;
    },
    setShowAllsearch(state, value){
      state.showAllsearch = value;
    },
    setCurrentTabTitle(state, value) {
      state.currentTabTitle = value;
    },
    //회사명 (8/7)
    setCmpny_nm(state, value){
      state.cmpny_nm = value;
    }
  },
  actions: {
    logout({ commit }) {
      commit('logout');
    },
    updateSearchData({ commit }, value) {
      commit('setSearchData', value);
    },
    updateCurrentTabTitle({ commit }, value) {
      commit('setCurrentTabTitle', value);
    },
    updateFG({ commit }, value) {
      commit('setFG', value);
    },
    updateFGT({ commit }, value) {
      commit('setFGT', value);
    },
    async logSave({ commit }, menu_id) {
      var userinfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.loginfo = {
        'CMPNY_ID': userinfo.cmpny_id,
        'EMPLYR_ID': userinfo.emplyr_id,
        'MENU_ID': menu_id,
        'TYPE': 'L',
        'EMPLYR_CONECT_IP': userinfo.client_ip
      }
      console.log('store - store.state.Hostname:', store.state.Hostname);
      axios.post("http://"+store.state.Hostname+":"+store.state.SupplyGatewayPort+"/common/SMB0010", this.loginfo)
        .then(() => { commit('setlogStatus', "sucess") })
        .catch((error) => { console.log(error); commit('setlogStatus', "fail"); })
    },
    
    //공지사항 
    updateNV({ commit }, value) {
      commit('setFormData', value);
    },
          async getPrintHtml(context, { gridData, columns, title, gridTitle, menu_id }) {
        const { PrintService } = await import('@/assets/js/PrintService');
        const printService = new PrintService(this, null);
        return await printService.generatePrintHtml({ gridData, columns, title, gridTitle, menu_id });
      },
          generateCalendar(context, { year, mouseenterData, monthMemoData, today }) {
          const { ExportService } = require('@/assets/js/ExportService');
          const exportService = new ExportService();
          return exportService.generateCalendar({ year, mouseenterData, monthMemoData, today });
      }
  },
  getters: {
    isAuthenticated: state => state.isAuthenticated,
    cmpny_nm: state => state.cmpny_nm
  }
});

export default store;