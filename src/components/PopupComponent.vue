<template>
    <div class="modal-wrap" v-show="isPopupOpen">
        <div class="modal-container" @click.stop="">
            <div class="modal-header">
                <p class="tit">{{ Popup_title }}</p>
                <a href="#a" @click="PopupClose" class="modal-close"></a>
            </div>
            <div class="modal-cont-wrap">
                <section class="search-box">
                    <slot name="modal-search">
                    </slot>
                </section>
                <div class="modal-cont">
                    <slot name="modal-content">
                    </slot>
                </div>
                <div class="modal-btn">
                    <ul>
                        <li>
                            <a href="#" class="btn btn-save" @click="PopupSave">저장</a>
                        </li>
                        <li>
                            <a href="#" class="btn btn-close" @click="PopupClose">취소</a>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </div>
</template>

<script>
export default {
    watch: {
        '$store.state.PC': {
            handler() {
                this.isPopupOpen = !this.isPopupOpen
                if(this.isPopupOpen){
                    this.$store.dispatch('updateFG', this.Popup_grid_id)
                }
                else{
                    this.$store.dispatch('updateFG', this.grid_id)
                    this.$store.commit('setPOC', new Date())
                }
            }
        }
    },
    props: {
        Popup_title: {
            default: () => ''
        },
        grid_id:{
            default: () => ''
        },
        Popup_grid_id:{
            default: () => ''
        }
    },
    mounted(){
        this.PopupInitSearch();
    },
    data() {
        return {
            isPopupOpen: false
        }
    },
    methods: {
        PopupSave(){
            this.$store.commit('setPBC', {TYPE:'S',DT:new Date()})
        },
        PopupClose(){
            this.isPopupOpen = false
            this.$store.dispatch('updateFG', this.grid_id);
            this.$store.commit('setPopupData', []);
        },
        PopupInitSearch(){
            const obj = {}
            for(const key in this.$store.state.searchData){
                if(!key.includes("_P")){
                    obj[key] = this.$store.state.searchData[key]
                }
            }
            this.$store.commit("setSearchData", obj);
            this.$store.commit('setPBC', {TYPE:'Q', DT: new Date()})
        }
    }
}
</script>
<style scoped></style>