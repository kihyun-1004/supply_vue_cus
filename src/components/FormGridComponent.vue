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
                <div class="PLMOKN" :id="grid_id"> 
                </div>
            </div>
        </section>
        <section :class="area_size2">
            <div class="grid-tit">
                <div class="tit">
                    <h3>{{ form_title }}</h3>
                </div>
            </div>
            <div>
                <div class="flex-container">
                    <template v-for="(key, index) in form_data" :key="index">
                        <template v-if="key.colspan == '1'">
                            <div class="flex-item-div">
                                <div class="flex-item-th">{{ key.title }}</div>
                                <div class="flex-item-td">{{ formData[key.field] }}</div>
                            </div>
                        </template>
                        <template v-else-if="key.colspan == '3'">
                            <div class="flex-item-div-3">
                                <div class="flex-item-th">{{ key.title }}</div>
                                <div class="flex-item-td-3">{{ formData[key.field] }}</div>
                            </div>
                        </template>
                    </template>
                    <template v-for="(key, index) in form_file" :key="index">
                        <template v-if="key.type == 'img'">
                            <div class="flex-item-div">
                                <div class="flex-item-th-img">{{ key.title }}</div>
                                <div class="flex-item-td-img">
                                    <img style="width: 100%;height: 100%;"
                                        :src="form_img_array[index] == undefined ? noimg : form_img_array[index][key.field]">
                                </div>
                            </div>
                        </template>
                        <template v-else-if="key.type == 'file'">
                            <div class="flex-item-div">
                                <div class="flex-item-th">{{ key.title }}</div>
                                <div class="flex-item-td">
                                    <div v-if="formData[key.field] != undefined">
                                        <button class="btn-tooltip tooltip-el" :data-title="key.title" :data-se="key.se"
                                            :data-gfi="formData[key.field]" @click="OPENTOOLTIP">
                                            click
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </template>
                    </template>
                </div>
            </div>
        </section>
        <div class="front-tooltip tooltip-el">
            <a class="btn-close" @click="CLOSETOOLTIP">❌</a>
            <a title="zip 다운로드" class="btn-zipfile" @click="ZIPDOWNLOAD">📂</a>
            <div class="file-tooltip">

            </div>
        </div>
    </div>
</template>

<script>
import axios from 'axios'
import { TabulatorFull as Tabulator } from 'tabulator-tables'
import { getCurrentDateTime } from '@/assets/js/common.js';

export default {
    props: {
        menu_id: {
            default: () => ''
        },
        //////////////////////////
        grid_id: {
            default: () => ''
        },
        grid_columns: {
            default: () => []
        },
        grid_size: {
            default: () => ''
        },
        grid_url: {
            default: () => ''
        },
        grid_title: {
            default: () => ''
        },
        area_size1: {
            default: () => ''
        },
        ////////////////////////////
        area_size2: {
            default: () => ''
        },
        ////////////////////////////
        form_title: {
            default: () => ''
        },
        form_data: {
            default: () => []
        },
        ////////////////////////////
        form_file: {
            default: () => []
        },
        file_title: {
            default: () => ''
        }
    },
    watch: {
        '$store.state.BC': {
            handler() {
                const TYPE = this.$store.state.BC.TYPE

                if (TYPE == "Q") {
                    if (this.$store.state.BC.form_at) {
                        this.form_img_array = []
                        this.$store.commit('setFormData', { [this.menu_id]: { GROUP_FILE_ID: 'noimage' } })
                    }
                    this.SEARCH();
                } else if (TYPE == "E") {
                    this.ed();
                    // const year = new Date().getFullYear();
                    // const month = String(new Date().getMonth() + 1).padStart(2, '0');
                    // const day = String(new Date().getDate()).padStart(2, '0');
                    // const hours = String(new Date().getHours()).padStart(2, '0');
                    // const minutes = String(new Date().getMinutes()).padStart(2, '0');
                    // const formattedDateTime = `${year}${month}${day}${hours}${minutes}`;

                    // this.table.download("xlsx", this.grid_title + "_" + formattedDateTime + ".xlsx", { sheetName: this.grid_title });
                }
            }
        },
        '$store.state.formData': {
            handler() {
                this.form_file.forEach(r => {
                    if (r.type == "img") {
                        this.form_img_array = []
                        this.form_img_array.push({ [r.field]: 'http://' + this.$store.state.Hostname + ':' + this.$store.state.SupplyGatewayPort + '/displayImage?GFI=' + this.formData[r.field] })
                    }
                })
            }
        },
        // 동적 그리드 적용 시 grid_columns prop 변경 감지하여 컬럼 업데이트
        grid_columns: {
            handler(newColumns) {
                if (this.table && newColumns) {
                    this.table.setColumns(newColumns);
                }
            },
            deep: true
        }
    },
    computed: {
        formData: {
            get() {
                return this.$store.state.formData[this.menu_id] || {};
            },
            set(newValue) {
                this.$store.commit('setFormData', { [this.menu_id]: newValue });
            }
        },
    },
    mounted() {
        this.initializeTable();
        this.$store.commit('setFormData', { [this.menu_id]: { GROUP_FILE_ID: 'noimage' } })
        this.table.on("rowClick", (e, row) => {
            row.getElement().parentNode.querySelectorAll('.orange').forEach(d => { d.classList.remove('orange') })
            row.getElement().classList.add('orange')
            this.$store.commit('setFormData', { [this.menu_id]: row.getData() })
        });

        document.addEventListener('click', (e) => {
            let target = e.target
            let tmp = true
            let tmp2 = false
            while (tmp) {
                if (target) {
                    if (!target.classList) {
                        target = target.parentElement;
                    } else {
                        if (!target.classList.contains('tooltip-el')) {
                            target = target.parentElement;
                        } else {
                            tmp = false
                            tmp2 = true
                        }
                    }
                } else {
                    tmp = false
                }
            }
            if (!tmp2) {
                if (document.querySelector('.front-tooltip')) {
                    document.querySelector('.front-tooltip').style.display = "none"
                }
            }
        })
    },
    data() {
        return {
            form_img_array: '',
            noimg: require('@/assets/image/noimage.png'),
        }
    },
    methods: {
        initializeTable() { // Grid init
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
        async SEARCH() {
            const CMPNY_ID = this.$route.params.cmpny_id

            try {
                console.log(this.grid_url)
                const iApiRes = await axios.get(this.grid_url, { params: { ...this.$store.state.searchData[this.menu_id], TYPE: 'Q', CMPNY_ID } })
                console.log(iApiRes)
                this.table.setData(iApiRes.data.body);

                document.querySelectorAll(".grid_tot").forEach((t) => {
                    t.innerHTML = iApiRes.data.body.length;
                });
                this.table.clearSort();
                if (this.table.getData().length === 0) { //데이터 조회시 데이터가 없으면 오류 메시지 출력
                    this.$toast.error("조회된 데이터가 없습니다.")
                    return;
                }
            } catch (error) {
                console.log(error);
            }
        },
        async OPENTOOLTIP(e) {
            const GROUP_FILE_ID = e.target.dataset.gfi
            const FILE_SE = e.target.dataset.se
            const param = { GROUP_FILE_ID, FILE_SE }

            const fronttooltip = document.querySelector('.front-tooltip')
            const tooltip = document.querySelector('.file-tooltip')
            const ul_element = document.createElement('ul')
            const getFiles = await axios.post("http://" + this.$store.state.Hostname + ":" + this.$store.state.SupplyGatewayPort + "/getFiles", param);

            if (getFiles.data.length > 0) {

                getFiles.data.forEach(r => {
                    const li_element = document.createElement('li')

                    li_element.innerHTML = `<a href="http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/download?ui=${r.FILE_ID}">${r.FILE_NM}</a>`
                    li_element.classList.add('file-tooltip-li')
                    li_element.style.textOverflow = 'ellipsis';
                    li_element.style.overflow = 'hidden';
                    li_element.style.whiteSpace = 'nowrap';

                    ul_element.appendChild(li_element)
                })

                tooltip.innerHTML = ul_element.innerHTML

                document.querySelector('.btn-zipfile').style.display = "inline"
                document.querySelector('.btn-zipfile').dataset.gfi = GROUP_FILE_ID
                document.querySelector('.btn-zipfile').dataset.se = FILE_SE
            } else {
                tooltip.innerHTML = `<p style="text-align: center;">파일없음</p>`
                document.querySelector('.btn-zipfile').style.display = "none"
            }
            fronttooltip.style.display = "flex"
            fronttooltip.style.top = (e.pageY - 200) + 'px'
            fronttooltip.style.left = (e.pageX - 250) + 'px'
            fronttooltip.style.flexDirection = "column"
            fronttooltip.style.alignItems = "center"
        },
        async ZIPDOWNLOAD(e) {
            let zipTitle = '';
            const GROUP_FILE_ID = e.target.dataset.gfi
            const FILE_SE = e.target.dataset.se
            const param = { GROUP_FILE_ID, FILE_SE }
            const getZipFile = await axios.post("http://" + this.$store.state.Hostname + ":"+this.$store.state.SupplyGatewayPort+"/getZipFile", param);

            if (this.$store.state.formData[this.file_title] != undefined) {
                zipTitle = this.$store.state.formData[this.file_title].replaceAll('.', '').replaceAll(' ', '_');
            }

            location.href = `http://${this.$store.state.Hostname}:${this.$store.state.SupplyGatewayPort}/zipdown?path=${getZipFile.data.SHA}&se=${FILE_SE}&zipTitle=${zipTitle}`
        },
        async CLOSETOOLTIP() {
            const fronttooltip = document.querySelector('.front-tooltip')
            fronttooltip.style.display = "none"
        },
        ed() {
            const cols = []
            this.table.getColumns(true).forEach((f, i) => { // true면 visible 컬럼만 추출, 값없거나 false면 모든 컬럼 추출      
                const def = f.getDefinition();
                if (def.field &&
                    def.title != undefined &&
                    def.title != 'STAT' &&
                    def.title != 'INDEX' &&
                    def.visible !== false) {
                    const col = { field: def.field, title: def.title, idx: i }
                    cols.push(col)
                }
            })

            if (this.table.getData().length > 0) {
                // const tit = this.grid_title
                const tit = `${this.grid_title}_${getCurrentDateTime()}`
                axios.post("http://" + this.$store.state.Hostname + ":" + this.$store.state.CommonFileServicePort + "/generateExcel", { data: this.table.getData(), cols }, {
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
            } else {
                this.$toast.error("조회된 데이터가 없습니다.")
            }
        }
    }
}
</script>

<style scoped>
.flex-container {
    display: flex;
    flex-wrap: wrap;
    /* justify-content: space-between; */
}

.flex-item-div {
    display: flex;
    width: 48%;
    margin: 1%;
}

.flex-item-div-3 {
    display: flex;
    width: 100%;
    margin: 1%;
}

.flex-container .flex-item-th {
    background-color: #f8f9fd;
    border: 1px solid black;
    box-sizing: border-box;
    text-align: center;
    color: black;
    height: 40px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 30%;
}

.flex-container .flex-item-th-img {
    background-color: #f8f9fd;
    border: 1px solid black;
    box-sizing: border-box;
    text-align: center;
    color: black;
    height: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
    width: 30%;
}

.flex-container .flex-item-td {
    border: 1px solid black;
    box-sizing: border-box;
    text-align: center;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding-left: 10px;
    width: 70%;
}

.flex-container .flex-item-td-3 {
    border: 1px solid black;
    box-sizing: border-box;
    text-align: center;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding-left: 10px;
    width: 175%;
}

.flex-container .flex-item-td-img {
    border: 1px solid black;
    box-sizing: border-box;
    text-align: center;
    height: 200px;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    padding-left: 10px;
    width: 70%;

}

.front-tooltip {
    background-image: url('@/assets/image/tooltip.png');
    background-size: cover;
    background-repeat: no-repeat;
    display: none;
    position: fixed;
    width: 330px;
    height: 200px;
    justify-content: center;
}

.file-tooltip {
    width: 300px;
    height: 100px;
    overflow-y: scroll;
}

.btn-zipfile {
    position: absolute;
    top: 15px;
    right: 45px;
}

.btn-close {
    position: absolute;
    top: 15px;
    right: 15px;

}
</style>