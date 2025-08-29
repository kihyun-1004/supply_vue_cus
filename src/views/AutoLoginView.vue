<template >
  <div class="login-wrap" v-if="isAutoLoginDone">
    <div class="login-left-box">
      <img :src="logoFile" alt="login-img">
      <p>MES SYSTEM</p>
    </div>
    <div class="login-right-box">
      <h4>Login</h4>
      <ul>
        <li>
          <ul class="login-input">
            <li>
              <label for="" id="" runat="">아이디</label>
              <input type="text" v-model="username" placeholder="사용자ID" @keyup.enter="handleEnter"/>
            </li>
            <li>
              <label for="" id="" runat="">비밀번호</label>
              <input type="password" v-model="password" placeholder="비밀번호" @keyup.enter="handleEnter"/>
            </li>
          </ul>
        </li>
        <li class="re-id save-wrap">
          <ul>
            <li>
              <span v-html="loginResult" style="color: red;"></span>
            </li>
            <li class="check-save">
              <input type="checkbox" v-model="isChecked">
              <label for="">Save</label>
            </li>
          </ul>
        </li>
        <li>
          <button type="button" @click="login" class="btn-login">로그인</button>
        </li>
      </ul>
    </div>
  </div>
  <div v-else>
  </div>
</template>

<script>
export default {
  async created() {

    await this.checkAutoLogin();

    // this.isAutoLoginDone = true;
    const response = await this.$http.post(`http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/getLOGO`,
        {CMPNY_ID: this.$route.params.cmpny_id});
    const file_id = response.data; // 서버 응답에서 데이터를 추출
    this.logoFile = 'http://' + this.$store.state.Hostname + ':' + this.$store.state.SupplyGatewayPort + '/displayImage?GFI=' + file_id;
  },
  data() {
    return {
      // 아이디와 패스워드는 편의를 위해 고정값 입력
      // 이후 개발 완료 시 제거 필요
      username: '',
      password: '',
      loginResult: '',
      isChecked: false,
      logoFile: '',
      allroute: [],
      isAutoLoginDone: false, // 자동 로그인 완료 여부
    };
  },
  mounted() {
    this.checkSessionUserId();
  },
  methods: {
    async checkAutoLogin() {
      // test URL http://localhost:8080/BN-BIP001/login?userInfo={"emplyr_id":"admin","emplyr_nm":"홍길동","dept_nm":"관리부","jbrp_nm":"대리","cmpny_id":"BN-BIP001","auth":"admin","cmpny_nm":"비아이피(주)"}&isAuthenticated=true
      const userInfoParam = this.$route.query.userInfo;
      const isAuth = this.$route.query.isAuthenticated;

      console.log(userInfoParam);
      console.log(isAuth);

      if (!userInfoParam || isAuth !== 'true') {
        // 파라미터 없으면 자동 로그인 안 함
        // this.isAutoLoginDone = true;
        return;
      }

      try {
        // userInfo 파라미터 디코딩 & 파싱
        const decoded = JSON.parse(decodeURIComponent(userInfoParam));

        // 필수값 검증 (불완전하면 실패 처리)
        if (!decoded.emplyr_id || !decoded.cmpny_id) {
          throw new Error('필수 파라미터 누락');
        }

        // 임시 CMPNY_ID = 0000
        // decoded.cmpny_id = '0000';

        sessionStorage.setItem('userInfo', JSON.stringify(decoded));
        //userInfo
        const userInfo = {
          emplyr_id: decoded.emplyr_id
          , emplyr_nm: decoded.emplyr_nm
          , dept_nm: decoded.dept_nm
          , jbrp_nm: decoded.jbrp_nm
          , cmpny_id: decoded.cmpny_id
          , cmpny_nm: decoded.cmpny_nm
          , client_ip: this.$store.state.Hostname
          , group_file_id: '',
        };

        sessionStorage.setItem('userInfo', JSON.stringify(userInfo));
        sessionStorage.setItem('tabItem', null);

        // 북마크 데이터 로딩
        const bookRES = await this.$http.post(`http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/getBookMark`, {
          CMPNY_ID: decoded.cmpny_id,
          EMPLYR_ID: decoded.emplyr_id,
          TYPE: 'Q',
        });

        sessionStorage.setItem('bookMarkData', JSON.stringify(bookRES.data));
        sessionStorage.setItem('isAuthenticated', true);
        this.$store.commit('setIsAuthenticated', true);

        // 목적지 결정 (returnUrl > 해시 > menu_id), 없다면 홈
        const q = this.$route.query;
        let dest = null;
        if (typeof q.returnUrl === 'string' && q.returnUrl) {
          dest = q.returnUrl;
        }
        if (!dest && window.location.hash) {
          const hp = window.location.hash.replace(/^#/, '');
          if (hp && hp.startsWith('/')) dest = hp;
        }
        if (!dest && typeof q.menu_id === 'string' && q.menu_id) {
          dest = `/${decoded.cmpny_id}/${q.menu_id}`;
        }
        const base = `/${decoded.cmpny_id}/`;
        if (!dest || !dest.startsWith(base)) {
          dest = base + 'home';
        }

        // 홈 이동
        // await this.$router.push({path: '/' + decoded.cmpny_id + '/home'});
        await this.$router.replace(dest); // push 대신 replace 사용

        // 지연 테스트
        // setInterval(async () => {
        //   await this.$router.push({path: '/' + decoded.cmpny_id + '/home'});
        // }, 4000);

      } catch (err) {

        console.warn('자동 로그인 실패 → 일반 로그인 유지', err);
        // 실패하면 아무 것도 안 하고 그냥 로그인 페이지 머무름
        this.isAutoLoginDone = true;
      }
    },
    login() {
      if (this.isChecked) {
        sessionStorage.setItem('saveUserId', this.username);
      } else {
        sessionStorage.removeItem('saveUserId');
      }
      // ID와 비밀번호를 서버로 전송
      this.$http.post(`http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/login`, {
        CMPNY_ID: this.$route.params.cmpny_id,
        EMPLYR_ID: this.username,
        EMPLYR_PASSWORD: this.password,
      }).then(async response => {
        if (response.data.length != 0) {

          //userInfo
          var userInfo = {
            emplyr_id: response.data.emplyr_ID
            , emplyr_nm: response.data.emplyr_NM
            , dept_nm: response.data.dept_CD
            , jbrp_nm: response.data.jbrp_CD
            , cmpny_id: response.data.cmpny_ID
            , client_ip: response.data.clientip
            , group_file_id: response.data.group_FILE_ID,
          };
          sessionStorage.setItem('userInfo', JSON.stringify(userInfo));
          sessionStorage.setItem('tabItem', null);

          // bookmarkData
          const bookRES = await this.$http.post(`http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/getBookMark`, {
            CMPNY_ID: this.$route.params.cmpny_id
            , EMPLYR_ID: this.username
            , TYPE: 'Q',
          });
          sessionStorage.setItem('bookMarkData', JSON.stringify(bookRES.data));

          // isAuthenticated는 sessionStorage를 여기서 처음 등록하고
          // store로 관리를 함
          sessionStorage.setItem('isAuthenticated', true);
          this.$store.commit('setIsAuthenticated', true);

          // 홈 페이지로 이동
          // this.$router.push({path: '/' + this.$route.params.cmpny_id + '/home'});

          // 수동 로그인도 동일 규칙 적용 (쿼리 기반 목적지로 이동)
          const q = this.$route.query;
          let dest = null;
          if (typeof q.returnUrl === 'string' && q.returnUrl) {
            dest = q.returnUrl;
          }
          if (!dest && window.location.hash) {
            const hp = window.location.hash.replace(/^#/, '');
            if (hp && hp.startsWith('/')) dest = hp; 
          }
          if (!dest && typeof q.menu_id === 'string' && q.menu_id) {
            dest = `/${this.$route.params.cmpny_id}/${q.menu_id}`;
          }
          const base = `/${this.$route.params.cmpny_id}/`;
          if (!dest || !dest.startsWith(base)) {
            dest = base + 'home';
          }
          await this.$router.replace(dest);

        } else {
          this.loginResult = '아이디 또는 패스워드를 확인 해주세요.';
        }
      }).catch(error => {
        // 오류 처리
        alert('아이디 또는 패스워드를 확인 해주세요');
        console.error(error);
      });
    },
    handleEnter: function() {
      if (this.username != '' && this.password != '') {
        this.login();
      } else {
        this.loginResult = '아이디 또는 패스워드를 확인 해주세요.';
      }
    },
    checkSessionUserId() {
      var userid = sessionStorage.getItem('saveUserId');
      if (userid) {
        this.username = userid;
        this.isChecked = true;
      }
    },
  },
};

</script>
