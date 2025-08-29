<template>
            <a href="#" title="즐겨찾기" v-bind:class="classbookmark" @click="bookMarkClick"></a>
  </template>
  
  <script>
  export default {
    data(){
        return{
            bool : false,
            EMPLYR_ID : "",
            menuID : "",
            classbookmark: "bookmark",
            userinfo : JSON.parse(sessionStorage.getItem("userInfo"))
        }
    },
    mounted(){
      
        this.checkBookMark();
    },
    methods:{
      checkBookMark(){
       
         this.EMPLYR_ID = this.userinfo.emplyr_id;
        const bookmarkData = JSON.parse(sessionStorage.getItem("bookMarkData"));
         this.menuID = this.$route.name;
  
        // 해당 MENU_ID가 이미 존재하는지 확인
         const existingBookmark = bookmarkData.find(r => r.MENU_ID === this.menuID);
         
         if(existingBookmark){
            this.bool = true;
            this.classbookmark = "bookmarkON";
         }else {
            this.bool = false;
            this.classbookmark = "bookmark";
         }
         
      },
      async bookMarkClick(){
         this.checkBookMark();
         if (this.bool) {
          // 존재하면 삭제
          await this.$http.post(`http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/getBookMark`, {
            CMPNY_ID: this.$route.params.cmpny_id,
            EMPLYR_ID: this.EMPLYR_ID,
            MENU_ID: this.menuID,
            TYPE: "D"
          });
        } else {
          // 존재하지 않으면 저장
          await this.$http.post(`http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/getBookMark`, {
            CMPNY_ID: this.$route.params.cmpny_id,
            EMPLYR_ID: this.EMPLYR_ID,
            MENU_ID: this.menuID,
            TYPE: "S",
            RGST_ID: this.EMPLYR_ID,
            BKMK_AT: "Y",
          });
        }
         // 처리 이후 세션 업데이트
        this.updateSessionData();
      },
     async updateSessionData() {
      // 세션에 bookmarkData 업데이트
      const bookRES = await this.$http.post(`http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/getBookMark`, { CMPNY_ID: this.$route.params.cmpny_id
                                                                                                      , EMPLYR_ID : this.EMPLYR_ID
                                                                                                      , TYPE : "Q" });
      sessionStorage.setItem('bookMarkData', JSON.stringify(bookRES.data));
      this.checkBookMark();
      this.$store.commit('setBookMark', { bookMark: Math.random()})
     },
     
  
    },
  }
  </script>
