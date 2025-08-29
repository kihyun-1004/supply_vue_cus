<template>  <!-- FOOTER -->
    <footer v-if="isAuthenticated">
        <div class="left">
          <span class="ico-message"></span>
        </div>
        <div class="right">
          마지막 접속 IP 192.168.10.41
        </div>
    </footer>
</template>
<script>
  export default {
    computed: {
    /** 로그인 확인 */
    isAuthenticated() {
        return this.$store.getters.isAuthenticated;
    }
  }
};
</script>