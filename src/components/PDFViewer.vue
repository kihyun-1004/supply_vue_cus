<template>
  
  <vue-pdf-app style="height: 100vh;" :pdf="pdfUrl"></vue-pdf-app>
</template>

<script>
import VuePdfApp from "vue3-pdf-app";
// import this to use default icons for buttons
import "vue3-pdf-app/dist/icons/main.css";

export default {
  props: {
    pdfUrl: {
      default: () => ''
    },
    
  },
  components: {
    VuePdfApp
  }
};
</script>