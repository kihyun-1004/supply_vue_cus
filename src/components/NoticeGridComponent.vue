<template>
    <div class="section-wrap row">
        <section :class="area_size1">
            <div class="grid-tit">
                <div class="tit">
                    <h3>{{ grid_title }}</h3>
                    <p class="total-txt">
                        <span>총</span>
                        <span class="grid_tot" :data-tot="grid_id">0</span>
                        <span>건</span>
                    </p>
                </div>
            </div>
            <div class="grid-wrap">
                <div class="PLMOKN" :id="grid_id"></div>
            </div>
        </section>
        <section :class="area_size2">
            <div class="grid-tit">
                <div class="tit">
                    <h3>{{ form_title }}</h3>
                </div>
            </div>
            <div class="grid-wrap">
                <table class="table-write">
                    <caption>공지사항 작성 테이블</caption>
                    <colgroup>
                        <col class="wp25">
                        <col class="wp35">
                        <col class="wp15">
                        <col class="wp25">
                    </colgroup>
                    <tbody>
                        <tr>
                            <th>구분</th>
                            <td colspan="3">
                                <div class="select-wrap">
                                    <select id="select_se" name="" class="select" v-model="formData.NOTICE_SE">
                                        <option value=""> 선택 </option>
                                        <option v-for="option in transData" :key="option.value" :value="option.value">{{
                                            option.label }}</option>
                                    </select>
                                    <span class="select-arrow"></span>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <th>적용일자</th>
                            <td colspan="3">
                                <div>
                                    <ul class="date-box">
                                        <li>
                                            <input type="date" id="fromDate_1" class="cal-date"
                                                v-model="formattedStartDate">
                                            <span class="ico-cal"></span>
                                            <label for="fromDate_1" class="hide">시작일</label>
                                        </li>
                                        <li>&nbsp;~&nbsp;</li>
                                        <li>
                                            <input type="date" id="toDate_1" class="cal-date" v-model="formattedEndDate">
                                            <span class="ico-cal"></span>
                                            <label for="toDate_1" class="hide">종료일</label>
                                        </li>
                                    </ul>
                                </div>
                            </td>
                        </tr>
                        <tr>
                            <th>제목</th>
                            <td><input type="text" name="text" class="" v-model="formData.NOTICE_SJ"></td>
                            <th>번호</th>
                            <td><input type="text" name="text" class="" v-model="formData.NOTICE_NO" readonly
                                    style="background-color: lightgray;"></td>
                        </tr>
                        <tr>
                            <th>내용</th>
                            <td colspan="3">
                                <textarea class="h340" v-model="formData.NOTICE_CN"></textarea>
                            </td>
                        </tr>
                    </tbody>
                </table>
                <FileComponent :se="file_se" :no="file_no" :atch_nm="file_atch_nm" />
            </div>
        </section>
    </div>
</template>

<script>
import FileComponent from '@/components/FileComponent.vue';
import { TabulatorFull as Tabulator } from 'tabulator-tables'
import axios from 'axios';
import store from '@/store';
export default {
    components: {
        FileComponent,
    },
    props: {
        area_size1: { default: () => '' }, // 그리드 넓이
        area_size2: { default: () => '' }, // 그리드 넓이

        grid_id: { default: () => '' }, // 그리드 id
        grid_columns: { default: () => [] }, // 그리드 컬럼
        grid_size: { default: () => { } }, // 그리드 넓이
        grid_title: { default: () => '' }, // 그리드 타이틀

        form_title: { default: () => '' }, // form 타이틀
        form_url: { default: () => '' }, // form API 주소

        file_se: { default: () => '' }, // 파일 구분?
        file_no: { default: () => '' }, // 파일 번호?
        file_atch_nm: { default: () => '' }, //?

        menu_id: { default: () => '' } // 메뉴 id
    },
    computed: {
        formData: {
            get() { return this.$store.state.formData; },
            set(newValue) { this.$store.commit('setFormData', newValue); }
        },
        formattedStartDate: {
            get() {
                const applc_begin_de = this.$store.state.formData ? this.$store.state.formData.APPLC_BEGIN_DE : '';
                if (applc_begin_de) {
                    // APPLC_BEGIN_DE의 값이 yyyy-MM-dd 형식인지 확인 후 true인 경우 그냥 return
                    // 아닌 경우, yyyy-MM-dd 형식으로 변환하여 return
                    if (this.regex.test(applc_begin_de)) {
                        return applc_begin_de
                    } else {
                        return `${applc_begin_de.substr(0, 4)}-${applc_begin_de.substr(4, 2)}-${applc_begin_de.substr(6, 2)}`;
                    }
                } else {
                    // 초기값이 없는 경우, 빈 문자열로 반환
                    return "";
                }
            },
            set(newValue) {
                if (newValue) {
                    const formattedStartDate = this.ConvertToDate(newValue);
                    this.$store.commit('setFormData', { ...this.$store.state.formData, APPLC_BEGIN_DE: formattedStartDate });
                }
            }
        },
        formattedEndDate: {
            get() {
                const applc_end_de = this.$store.state.formData ? this.$store.state.formData.APPLC_END_DE : '';
                if (applc_end_de) {
                    // APPLC_END_DE 값이 yyyy-MM-dd 형식인지 확인 후 true인 경우 그냥 return
                    // 아닌 경우, yyyy-MM-dd 형식으로 변환하여 return
                    if (this.regex.test(applc_end_de)) {
                        return applc_end_de;
                    } else {
                        return `${applc_end_de.substr(0, 4)}-${applc_end_de.substr(4, 2)}-${applc_end_de.substr(6, 2)}`;
                    }
                } else {
                    // 초기값이 없는 경우, 빈 문자열로 반환
                    return "";
                }
            },
            set(newValue) {
                if (newValue) {
                    const formattedEndDate = this.ConvertToDate(newValue);
                    this.$store.commit('setFormData', { ...this.$store.state.formData, APPLC_END_DE: formattedEndDate });
                }
            }
        }
    },
    watch: {
        '$store.state.BC': {
            handler() {
                const TYPE = this.$store.state.BC.TYPE;
                if (typeof (this.$store.state.BC.DT) != "string") {
                    if (TYPE == "Q") {
                        this.SEARCH();
                    } else if (TYPE == "A") {
                        this.ADD();
                    } else if (TYPE == "S") {
                        this.SAVE();
                    }else if (TYPE == "E") {
                        if (this.grid_id == this.$store.state.FG.focus) {

                            this.ed();
                        }
                    }
                }
            }
        }
    },
    mounted() {
        this.setCombobox();
        this.initalizeTable();
        this.table.on("rowClick", function (e, row) {
            console.log(row.getData());
            store.commit('setFormData', row.getData());
        })
    },
    data() {
        return {
            regex: /^\d{4}-\d{2}-\d{2}$/,
            transData: [],
            userInfo: JSON.parse(sessionStorage.getItem("userInfo")),
        }
    },
    methods: {
        initalizeTable() {
            this.table = new Tabulator('#' + this.grid_id, {
                index: "G_INDEX",
                validationMode: "highlight",
                columns: this.grid_columns,
                columnHeaderVertAlign: 'middle',    // 컬럼명 가운데 정렬
                width: this.grid_size.width,
                layout: 'fitColumns',
                rowFormatter: function (row) {
                    var data = row.getData();
                    if (data.STAT == 'I') {
                        row.getElement().style.color = "blue";
                    }
                },
            })
        },
        async setCombobox() {
            const CMPNY_ID = this.userInfo.cmpny_id; // 회사id
            const MJR_CODE = "NOTICE_SE"; // 가져올 공통코드
            const ALL_AT = "N"; // 전체 포함 유무
            const res = await axios.post("http://" + this.$store.state.Hostname + ":" + this.$store.state.SupplyGatewayPort + "/common/COMMCD", { CMPNY_ID, MJR_CODE, ALL_AT });

            try {
                this.transData = res.data.map(item => ({ value: item.CODE, label: item.NAME }));
                this.$store.commit('setFormData', { ...this.$store.state.formData, NOTICE_SE: '' });
            } catch (error) {
                console.log(error);
            }
        },
        async SEARCH() { // 공지사항 조회
            const CMPNY_ID = this.userInfo.cmpny_id;
            console.log(this.$store.state.searchData[this.menu_id])
            try {
                const res = await axios.post(this.form_url, { ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID });

                this.table.setData(res.data);
                document.querySelectorAll(".grid_tot").forEach((t) => {
                    t.innerHTML = res.data.length;
                });

                this.table.clearSort();
                this.ADD();
            } catch (error) {
                console.log(error);
            }
        },
        async ADD() { // 공지사항 추가
            const CMPNY_ID = this.userInfo.cmpny_id;
            const TYPE = "A";

            this.$store.state.formData.WRITNG_DE = this.ConvertToDate(this.$store.state.formData.WRITNG_DE);
            this.$store.state.formData.APPLC_BEGIN_DE = this.ConvertToDate(this.$store.state.formData.APPLC_BEGIN_DE);
            this.$store.state.formData.APPLC_END_DE = this.ConvertToDate(this.$store.state.formData.APPLC_END_DE);

            try {
                const res = await axios.post(this.form_url, { ...this.$store.state.formData, CMPNY_ID, TYPE });
                const NOTICE_NO = res.data[0].NOTICE_NO;
                const APPLC_BEGIN_DE = new Date().getFullYear() + '-' + new Date().getMonth() + '-' + new Date().getDate();
                const APPLC_END_DE = new Date().getFullYear() + '-' + (new Date().getMonth() + 1) + '-' + new Date().getDate();

                this.$store.commit('setFormData', { NOTICE_NO, NOTICE_SE: '', APPLC_BEGIN_DE, APPLC_END_DE });
            } catch (error) {
                console.log(error);
                this.$toast.error("추가 실패");
            }
        },
        async SAVE() { // 공지사항 저장
            const CMPNY_ID = this.userInfo.cmpny_id;
            const TYPE = "S";
            const REGISTER_ID = this.userInfo.emplyr_id;

            if (confirm("저장 하시겠습니까?")) {
                try {
                    this.$store.state.formData.WRITNG_DE = this.ConvertToDate(this.$store.state.formData.WRITNG_DE);
                    this.$store.state.formData.APPLC_BEGIN_DE = this.ConvertToDate(this.$store.state.formData.APPLC_BEGIN_DE);
                    this.$store.state.formData.APPLC_END_DE = this.ConvertToDate(this.$store.state.formData.APPLC_END_DE);

                    const res = await axios.post(this.form_url, { ...this.$store.state.formData, CMPNY_ID, TYPE, REGISTER_ID });

                    this.$toast.success("저장 완료");
                    this.$store.commit('setFileUp', res.data[0].res);
                } catch (error) {
                    console.log(error);
                    this.$toast.error("저장 실패");
                }
            }
        },
        ConvertToDate(Date) {
            if (this.regex.test(Date)) {
                return Date.replace(/-/g, "");
            } else {
                return Date;
            }
        },
        ed(){
            const cols = []
            this.table.getColumns().forEach((f, i) => {
                const def = f.getDefinition();
                if(def.title != undefined && def.title != "STAT" && def.title != "INDEX"){
                    const col = {field:def.field, title:def.title, idx: i}
                    cols.push(col)
                }
            })

            if(this.table.getData().length > 0){
                const tit = this.grid_title
                axios.post("http://" + this.$store.state.Hostname + ":" + this.$store.state.CommonFileServicePort + "/generateExcel", {data:this.table.getData(), cols}, {
                    responseType: 'blob',  // 이진 데이터 요청 설정
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }).then(function (response) {
                    // Blob으로부터 URL 생성
                    var url = window.URL.createObjectURL(new Blob([response.data]));
    
                    // a 태그를 이용하여 다운로드 링크 생성
                    var link = document.createElement('a');
                    link.href = url;
                    link.setAttribute('download', tit + '.xlsx');
                    document.body.appendChild(link);
    
                    // 다운로드 링크 클릭 및 제거
                    link.click();
                    document.body.removeChild(link);
                }).catch(function (error) {
                    console.error('Error:', error);
                });
            }else{
                this.$toast.error("조회된 데이터가 없습니다.")
            }
        }
    }
}
</script>