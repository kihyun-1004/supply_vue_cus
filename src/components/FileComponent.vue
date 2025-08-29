<template>
  <div class="file-up-wrap">
    <table class="table-write">
      <caption>{{ this.atch_nm }} 테이블</caption>
      <colgroup>
        <col class="wp25">
        <col class="wp35">
        <col class="wp15">
        <col class="wp25">
      </colgroup>
      <tbody>
        <tr>
          <th>{{ this.atch_nm }}</th>
          <td colspan="3">
            <ul :id="this.no">

            </ul>
          </td>
        </tr>
        <tr>
          <th>{{ this.atch_nm }}zip</th>
          <td colspan="3">
            <ul :id="this.no + 'zip'">

            </ul>
          </td>
        </tr>
      </tbody>
    </table>

    <!-- 파일 선택기 영역 (다중 선택을 지원함) -->
    <input type="file" ref="fileInput" id="ex_file" multiple @change="handleFileChange" hidden />
    <label for="ex_file">파일선택</label>
    <!--  -->

    <!-- 드래그 앤 드롭 영역 -->
    <div class="drop-zone" @dragover.prevent @drop="handleDrop">
      <p>파일을 여기에 끌어다 놓으세요.</p>
    </div>

    <!-- 선택한 파일 정보 표시 -->
    <div class=" file-table-list" v-if="selectedFiles.length > 0">
      <h3>선택한 파일 정보:</h3>
      <table class="table-list">
        <caption>선택한 파일 정보 테이블</caption>
        <colgroup>
          <col class="wauto">
          <col class="wp25">
          <col class="wp20">
          <col class="wp15">
        </colgroup>
        <thead>
          <tr>
            <th>파일 이름</th>
            <th>파일 크기</th>
            <th>파일 타입</th>
            <th>선택</th> <!-- 삭제 버튼을 위한 열 추가 -->
          </tr>
        </thead>
        <tbody>
          <template v-for="(file, index) in selectedFiles" :key="file.name">
            <tr v-if="file.STAT != 'D'">
              <td>{{ file.name }}</td>
              <td>{{ formatFileSize(file.size) }}</td>
              <td>{{ getFileType(file.name) }}</td>
              <td>
                <button @click="removeFile(index)" class="btn-delete">삭제</button>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>
  
<script>
import axios from 'axios';
export default {
  props: {
    se: {
      default: () => ''
    },
    no: {
      default: () => ''
    },
    atch_nm: {
      default: () => ''
    }
  },
  data() {
    return {
      selectedFiles: [], // 선택한 파일들을 저장할 배열
    };
  },
  watch: {
    '$store.state.formData': {
      handler() {
        this.getFileData();
      }
    },
    '$store.state.FileUp': {
      handler() {
        if (this.$store.state.FileUp != "") {
          this.uploadFiles();
        }
      },
    },
  },
  methods: {
    checkFile(e){
      let size = true;
      let ext = true;
      let extStr = '';
      let extSet = new Set();
      const disableExt = [
        'hwp', 'doc', 'docx', 'ppt', 'pptx', 'xls', 'xlsx', 'txt', 'csv', 'jpg', 'jpeg', 'gif', 'png', 'bmp', 'pdf'
      ]
      e.forEach((t) => {
        if(t.size > 10485760){
          size = false;
        }
        if(!disableExt.includes(t.name.split('.').pop().toLowerCase())){
          ext = false;
          extSet.add(t.name.split('.').pop().toLowerCase())
        }
      })
      if(!size){
        this.$toast.error('파일의 용량이 10MB 초과 할 수 없습니다.')
      }
      if(!ext){
        Array.from(extSet).forEach((e) => {
          extStr += e + ' ';
        })
        this.$toast.error(extStr + '확장자는 업로드 할 수 없습니다.')
      }

      return size * ext;
    },
    handleFileChange(event) {
      if(this.checkFile(Array.from(event.target.files))){
        this.selectedFiles = [...this.selectedFiles, ...Array.from(event.target.files)];
      }
    },
    handleDrop(event) {
      event.preventDefault();
      if(this.checkFile(Array.from(event.dataTransfer.files))){
        this.selectedFiles = [...this.selectedFiles, ...Array.from(event.dataTransfer.files)];
      }
    },
    uploadFiles() {
      if (this.selectedFiles.length > 0) {
        // 선택한 다중 파일을 서버로 업로드
        const formData = new FormData();
        let cnt = 0;
        for (let i = 0; i < this.selectedFiles.length; i++) {
          if (this.selectedFiles[i].STAT == undefined) {
            const file = this.selectedFiles[i];
            formData.append("file", file); // files[] 파라미터에 다중 파일 추가
            cnt++
          }
        }
        formData.append("CMPNY_ID", this.$route.params.cmpny_id);
        formData.append("MENU_SE", this.se);
        formData.append("GROUP_FILE_ID", this.$store.state.FileUp);
        formData.append("FILE_SE", "FILE");
        

        if (cnt > 0) {
          axios.post("http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/upload", formData)
        }

        let param = [];
        this.selectedFiles.forEach((f) => {
          if (f.STAT == "D") {
            param.push({CMPNY_ID: this.$route.params.cmpny_id, FILE_ID: f.FILE_ID });
          }
        })
        console.log(param);
        axios.post("http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/deleteFile", param).then(() => {
          this.selectedFiles = [];
        });
      } else {
        console.log(" action OK But no File");
      }
      this.$store.commit('setFileUp', '');
      this.$store.commit('setBC', { TYPE:'Q', DT: new Date()})
    },
    formatFileSize(size) {
      if (size === 0) {
        return "0 Bytes";
      } 
      
      const k = 1024;

      const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
      const i = parseInt(Math.floor(Math.log(size) / Math.log(k)));
      // const fileSize = Math.round(100 * (size / Math.pow(k, i))) / 100;
      return Math.round(100 * (size / Math.pow(k, i))) / 100 + " " + sizes[i];
    },
    getFileType(fileName) {
      // 파일 이름으로부터 파일 확장자를 추출하여 파일 타입을 판별
      const extension = fileName.split('.').pop().toLowerCase();
      return extension;
    },
    removeFile(index) {
      // 선택한 파일 배열에서 파일을 제거
      const STAT = this.selectedFiles[index].STAT;
      if (STAT == undefined) {
        this.selectedFiles.splice(index, 1);
      } else {
        this.selectedFiles[index].STAT = "D"
      }
    },
    async getFileData() {
      let zipTitle = '';
      const param = {
        CMPNY_ID: this.$route.params.cmpny_id,
        MENU_SE: this.se,
        FILE_SE: "FILE",
        GROUP_FILE_ID: this.$store.state.formData[this.no],
      }
      const getFiles = await axios.post("http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/getFiles", param);
      if(this.$store.state.formData.NOTICE_SJ != undefined){
        zipTitle = this.$store.state.formData.NOTICE_SJ.replaceAll('.','').replaceAll(' ','_');
      }
      let str = "";
      getFiles.data.forEach((f) => {
        str += `<li>
                        <a href="http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/download?ui=${f.FILE_ID}">${f.FILE_NM}</a>
                    </li>`;
      })
      document.querySelector("#" + this.no).innerHTML = str;

      if (getFiles.data.length > 0) {
        const getZipFile = await axios.post("http://"+this.$store.state.Hostname+":"+this.$store.state.SupplyGatewayPort+"/getZipFile", param);
        document.querySelector("#" + this.no + "zip").innerHTML = `<li>
                        <a href="http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/zipdown?path=${getZipFile.data.SHA}&se=FILE&zipTitle=${zipTitle}">${zipTitle}.zip</a>
                    </li>`
      } else {
        document.querySelector("#" + this.no + "zip").innerHTML = "";
      }
      this.selectedFiles = [];
      let gFile = [];
      if (getFiles.data.length > 0) {
        getFiles.data.forEach((f) => {
          gFile = [...gFile, ...[{ name: f.FILE_NM, size: f.FILE_CPCTY, STAT: f.STAT, FILE_ID: f.FILE_ID }]]
        })
        this.selectedFiles = [...gFile];
      }
    }
  },
};
</script>
  