<template>
  <!-- HEADER -->
  <!--로그인 했을 경우에만 보임-->
  <header id="nav" v-if="isAuthenticated">
    <!--<router-link class="menu" to="/menu1">가짜메뉴</router-link> |
      <button @click="logout">로그아웃</button>-->
    <div class="left">
      <h1 class="logo">
<!--        <img :src="logoFile" alt="logo">-->
        스마트제조혁신기술개발지원사업
      </h1>
      <h2 class="logo">이산공정 스마트 제조데이터 공유 플랫폼</h2>
    </div>
    <div class="right">
      <ul>
        <li>
          <h1 class="logo">{{cmpny_nm}}</h1>
        </li>
        <!-- <li>
          <a href="#" class="ico-web">{{ currentLanguage.lang }}</a>
          <ul class="ico-web-detail">
            <li v-for="language in languages" :key="language">
              <a href="#" @click.prevent="changeLanguage(language)">{{ language.lang }}</a>
            </li>
          </ul>
        </li> -->
        <!-- <li><a href="#" title="도움말" class="ico-support"></a></li>  -->
        <!-- <li><a href="#" title="알림" class="ico-bell"><span>5</span></a></li> -->
        <!-- <li><a href="#" title="설정" class="ico-setting"></a></li> -->
        <li>
          <a href="#" title="사용자" class="btn-user">
            <img src="../../assets/images/common/img-user.png" alt="사용자이미지">
            <span v-html="userName"></span> 님
          </a>
          <ul class="btn-user-detail">
            <li>
              <img src="../../assets/images/common/img-user-detail.png" alt="사용자이미지">
              <span v-html="userName"></span>
              <ul class="user-group">
                <li v-html="userDept"></li>
                <li v-html="userJbrp"></li>
              </ul>
            </li>
            <li>
              <ul class="user-detail-btn-wrap">
                <li><a href="#" @click="changePassword" title="패스워드변경" class="pw-change">암호변경</a></li>
                <li><button @click="logout">로그아웃</button></li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    </div>

  </header>
  <!--  모달창 content  -->
  <div class="modal-wrap pw-modal" v-show="modalCheck">
    <div class="modal-container" @click.stop="">
      <div class="modal-header">
        <p class="tit">암호변경 팝업</p>
        <a href="#a" @click="modalClose" class="modal-close" title="닫기"></a>
      </div>
      <div class="modal-cont-wrap">
        <div class="modal-cont">
          <dl>
            <dt>현재 비밀번호</dt>
            <dd>
              <input type="password" v-model="emplyr_password" name="" id="" />
            </dd>
          </dl>
          <dl>
            <dt>새비밀번호</dt>
            <dd>
              <input type="password" v-model="newPassword" name="" id="" />
            </dd>
          </dl>
          <dl>
            <dt>새비밀번호 확인</dt>
            <dd>
              <input type="password" v-model="newPassword2" name="" id="" />
            </dd>
          </dl>
        </div>
        <div class="modal-btn">
          <ul>
            <li>
              <a href="#" class="btn btn-save" @click="modalOk" title="저장">저장</a>
            </li>
            <li>
              <a href="#" class="btn btn-close" @click="modalClose" title="취소">취소</a>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
//import { error } from 'jquery';


export default { 
  data() {
    return {
      modalCheck: false,
      emplyr_password: "",
      newPassword: "",
      newPassword2: "",
      userName: "",
      userDept: "",
      userJbrp: "",
      cmpny_nm: "", // 회사명 추가 (8/7)
      logoFile: "",
      currentLanguage: { lang:'한국어'},
      defaultlanguages: [{ lang:'한국어' },{ lang:'English'}, {lang:'日本語'}],
      languages: [],
    }
  },
  created() {  // 컴포넌트 생성 직후 실행
    var userinfo = JSON.parse(sessionStorage.getItem("userInfo"));
    this.userName = userinfo.emplyr_nm;
    this.userDept = userinfo.dept_nm;
    this.userJbrp = userinfo.jbrp_nm;
    this.cmpny_nm = userinfo.cmpny_nm; // 회사명 추가 (8/7)
    console.log("userInfo:", userinfo); // 여기서 cmpny_nm이 있는지 확인
    this.logoFile = 'http://' + this.$store.state.Hostname + ':' + this.$store.state.SupplyGatewayPort + '/displayImage?GFI=' + userinfo.group_file_id;
    

     // store에서 회사명 가져오기 (로그인 후 새로고침 시에도 유지)
    if (this.$store.getters.cmpny_nm) {
      this.cmpny_nm = this.$store.getters.cmpny_nm;
    }
    
    // 하단코드 주석처리 7/30
    // if(localStorage.getItem("setLanguage") == undefined){
    //   this.changeLanguage(this.currentLanguage);
    // } else {
    //   const getLanguage = JSON.parse(localStorage.getItem("setLanguage"));
    //   this.changeLanguage(getLanguage);
    // }
  },
  computed: {  // computed - 상태 확인용 계산 속성
    /** 로그인 확인 */
    isAuthenticated() {
      return this.$store.getters.isAuthenticated;
    },
  },
  methods: {
    logout() {
    // vuex 상태 초기화 (전역 사용자 정보, 인증 상태 제거)
      this.$store.dispatch('logout');


    // 클라이언트 측 세션/뷰 상태 초기화
      this.logoFile = "";  // vue 컴포넌트 로고 이미지 상태 초기화 
      // sessionStorage.setItem("tabItem", []);  // 탭 메뉴 상태를 초기화해서 유지.
      sessionStorage.setItem("tabItem", JSON.stringify([]));
      sessionStorage.removeItem("userInfo");
      sessionStorage.removeItem("isAuthenticated");
      sessionStorage.removeItem("bookMarkData");
      sessionStorage.removeItem("menuList");

      // 회사명 초기화
      this.$store.commit('setCmpny_nm', '');

    setTimeout(() => {
          window.location.replace(`http://220.92.117.221:8083/${this.$route.params.cmpny_id}/login`);
        }, 100);
      },

    // 패스워드 변경 모달 팝업 오픈
    changePassword() {
      // this.$toast.success('<p>성공 메시지</p><p class="detail">내용입력란입니다.</p>');
      // this.$toast.warning('<p>경고 메시지</p><p class="detail">내용입력란입니다.</p>');
      // this.$toast.error('<p>에러 메시지</p><p class="detail">내용입력란입니다.</p>');
      this.modalCheck = !this.modalCheck
    },
    // 패스워드 변경 확인   // 기존코드    
/**    modalOk() {
      var userinfo = JSON.parse(sessionStorage.getItem("userInfo"));

      var id = userinfo.emplyr_id;
      var cmpny_id = userinfo.cmpny_id;
      if (this.newPassword === this.newPassword2) {

        this.$http.post('http://' + this.$store.state.Hostname + ':' + this.$store.state.SupplyGatewayPort + '/changePW', {
          EMPLYR_ID: id,
          CMPNY_ID: cmpny_id,
          EMPLYR_PASSWORD: this.emplyr_password,
          NEWPASSWORD: this.newPassword
        })
          .then(response => {
            // 서버 응답 처리
            if (response.data != null) {

              if (response.data == 0) {
                this.$toast.error('<p>에러</p><p class="detail">기존 패스워드가 일치 하지 않습니다.</p>');
              } else {

                this.$toast.success('<p>변경 완료</p><p class="detail">변경이 완료되었습니다. 여기를 클릭 하여 다시 로그인을 해주세요.</p>', {
                  onClick: () => { this.logout(); }
                });
                this.modalCheck = !this.modalCheck
                //this.logout();
              }
            } else {
              console.log("no");
            }
          })
          .catch(error => {

            console.error(error);
          });
      } else {
        this.$toast.warning('<p>패스워드 확인</p><p class="detail">변경 할 패스워드가 일치 하지 않습니다..</p>');
      }
    },
*/
    // 패스워드 변경  // 수정코드 (7/29)
    modalOk() {
      const userinfo = JSON.parse(sessionStorage.getItem("userInfo"));
      
      if (!userinfo) {
        this.$toast.error('<p>오류</p><p class="detail">세션이 만료되었습니다. 다시 로그인하세요.</p>');
        this.logout();
        return;
  }

      const id = userinfo.emplyr_id; //admin
      const cmpny_id = userinfo.cmpny_id; 
      // const cmpny_id = 'BN-GRU001';

      // 1. 입력값 검증
      if (!this.emplyr_password || !this.newPassword) {
        this.$toast.warning('<p>경고 메시지</p><p class="detail">현재 비밀번호와 새 비밀번호를 모두 입력해주세요.</p>');
        return;
      }

      // 2. 새 비밀번호 확인 일치 여부
      if (this.newPassword !== this.newPassword2) {
        this.$toast.warning('<p>경고 메시지</p><p class="detail">변경할 비밀번호가 일치하지 않습니다.</p>'); 
        return;
      }

      // 3. API 호출 (PUT | POST, http://220.92.117.221:8091/auth/changePW )
        this.$http.post('http://220.92.117.221:8091/auth/changePW', {
        // 파라미터
          EMPL_NO : id,                          // EMPL_NO (사용자ID)
          CMPNY_ID : cmpny_id,                   // CMPNY_ID (회사ID)
          PW : this.emplyr_password,             // PW (현재 비밀번호)
          N_PW : this.newPassword                // N_PW (신규 비밀번호)
        })

        // 응답 확인
        .then(response => {
          // 성공시 {success : true}  --> alert 후 http://220.92.117.221:8083/0000/login 로 연결
          const res = response.data;
          if(res && res.success === true) {
            console.log("response.data = " + res);
            console.log("response.data.success = " + res.success);
                this.$toast.success('<p>변경 완료</p><p class="detail">변경이 완료되었습니다. 재로그인하세요.</p>');
                // 3초 후 로그아웃 실행
                setTimeout(() => {this.logout();}, 3000);
          } else { 
            this.$toast.error('<p>변경 실패</p><p class="detail">기존 비밀번호가 올바르지 않거나 오류가 발생했습니다.</p>');
            }
          })
    },

    // 모달 닫기
    modalClose() {
      this.modalCheck = !this.modalCheck
      this.emplyr_password = "";
      this.newPassword = "";
      this.newPassword2 = "";
    },
    changeLanguage(language){      
      this.languages = this.defaultlanguages;
      this.languages = this.languages.filter(item => item.lang != language.lang);
      this.currentLanguage = language;
      localStorage.setItem("setLanguage", JSON.stringify(language));
    },
  }
};
</script>

<style scoped>
header h1 {
  font-family: 'jalnan';
  font-size: 22px;
}
header h2 {
  color: #0173C7;
  letter-spacing: -1px;
}
</style>

