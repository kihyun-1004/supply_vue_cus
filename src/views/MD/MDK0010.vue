<template>
    <div>
      
      <S6ViewComponent :viewNm="viewNm">
        <template #buttonComponent>
          <ButtonComponent
            :menu_id="menu_id"
          />
        </template>
        <div class="section-wrap row hp100">
          <section class="section-cal">
            <div id="calendarDiv" ref="pdfContent"></div>
            <div class="RSTDE_NM" ref="RSTDE_NM" style="display: none;"></div>
          </section>
        </div>
      </S6ViewComponent>
    </div>

    <div class="contents-wrap">
      <!--div class="page-common">
        <div class="right">
            <div class="pagebutton-box">
                <ul>
                    <li><a href="#" title="PDF 다운로드" class="navy btn-down" @click="generateAndDownloadPDF">PDF 다운로드</a></li>
                </ul>
            </div>
        </div> 
      </div-->
      <div class="page-contents">
      </div>
    </div>
  </template>



<script>
import axios from 'axios';
import S6ViewComponent from '@/components/S6ViewComponent.vue';
import ButtonComponent from '@/components/ButtonComponent.vue';
export default {
    data() {
        return {
            today: this.getToday(),
            selectedYear: this.getToday().substr(0, 4),
            menu_id: 'MDK0010',
            mouseenterData: {},
            viewNm:'WORK CALENDAR',
            pdfData: [],
        };
    },
    components:{
        ButtonComponent,
        S6ViewComponent
    },
    mounted() {
        this.showYear(this.selectedYear);
        this.$store.dispatch('logSave', this.$router.currentRoute.value.name);
        // JavaScript 함수에서 Vue 컴포넌트에 접근할 수 있도록 설정
        window.vueInstance = this;
        // window.refreshCalendar 함수 정의
        window.refreshCalendar = (year) => {
            console.log('refreshCalendar called with year:', year);
            this.showYear(year);
        };
    },
    methods: {
        getToday() {
            const now = new Date();
            const year = now.getFullYear();
            const month = String(now.getMonth() + 1).padStart(2, '0');
            const day = String(now.getDate()).padStart(2, '0');
            
            return `${year}${month}${day}`;
        },
        showYear(year) {
            const CMPNY_ID = this.$route.params.cmpny_id;
            const RSTDE_DE = year;

            axios.get("http://"+this.$store.state.Hostname+":"+this.$store.state.CollectGatewayPort+"/collect/MD/MDK0010",{ params:{ CMPNY_ID, RSTDE_DE, TYPE: "Q" } })
                .then((res) => {
                    const arr = res.data.body;
                    // 날짜별 메모
                    this.mouseenterData = arr.reduce((data, d) => {
                        data[d.RSTDE_DE] = d.RSTDE_NM;
                        return data;
                    }, {});
                    // 월별 메모: { '06': { '회사휴무': [5, 6], '현충일': [6] }, ... }
                    this.monthMemoData = arr.reduce((data, d) => {
                        const month = d.RSTDE_DE.substr(4,2); // '06'
                        const day = Number(d.RSTDE_DE.substr(6,2)); // 6
                        if (!data[month]) data[month] = {};
                        if (!data[month][d.RSTDE_NM]) data[month][d.RSTDE_NM] = [];
                        data[month][d.RSTDE_NM].push(day);
                        return data;
                    }, {});
                    this.pdfData = Object.entries(this.mouseenterData).map(([date, name]) => ({ date, name }));
                    this.$store.dispatch('generateCalendar', {
                      year,
                      mouseenterData: this.mouseenterData,
                      monthMemoData: this.monthMemoData, // 추가!
                      today: this.today
                    }).then(calendarHTML => {
                        document.querySelector('#calendarDiv').innerHTML = calendarHTML;
                        // 달력이 DOM에 추가된 후 이벤트 리스너 추가
                        this.$nextTick(() => {
                            this.attachEventListeners();
                            this.attachCalendarEvents();
                        });
                    });
                });
        },
        attachEventListeners() {
            // 새로운 캘린더 구조에 맞는 이벤트 리스너
            document.querySelectorAll(".date-cell").forEach((d) => {
                d.addEventListener("mouseenter", (e) => {
                    if (this.mouseenterData[e.target.dataset.date] != undefined) {
                        const RSTDE_NM = document.querySelector(".RSTDE_NM");

                        RSTDE_NM.style.display = "block";
                        RSTDE_NM.style.left = (e.pageX) + "px";
                        RSTDE_NM.style.top = (e.pageY) + "px";
                        RSTDE_NM.innerHTML = `${e.target.dataset.date}<br>${this.mouseenterData[e.target.dataset.date]}`;
                    }
                })

                d.addEventListener("mouseleave", () => {
                    document.querySelector(".RSTDE_NM").style.display = "none";
                })
            })
        },
        attachCalendarEvents() {
            const yearInput = document.getElementById('yearInput');
            const prevBtn = document.getElementById('prevYear');
            const nextBtn = document.getElementById('nextYear');
            if (yearInput) {
                yearInput.onkeydown = (e) => {
                    if (e.key === 'Enter') this.showYear(Number(yearInput.value));
                };
                yearInput.onblur = () => this.showYear(Number(yearInput.value));
            }
            if (prevBtn) {
                prevBtn.onclick = () => {
                    if (yearInput) this.showYear(Number(yearInput.value) - 1);
                };
            }
            if (nextBtn) {
                nextBtn.onclick = () => {
                    if (yearInput) this.showYear(Number(yearInput.value) + 1);
                };
            }
        },
    }
};

</script>

<style type="text/css">



td.daytop {
    width: 18px;
    background-color: lemonchiffon;
    border: solid 1px powderblue;
}

#now {
    background-color: yellow;
}

.RSTDE_NM {
    display: none;
    position: fixed;
    color: #f8002f;
    background-color: #fff;
    /* width: 100px; */
    cursor: default;
    border: 1px solid #f8002f;
    border-radius: 5px;
    padding: 12px;
    box-shadow: 0 2px 6px 0 rgba(0,0,0,.1);
}

</style>
