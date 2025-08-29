<template>
    <div class="contents-wrap">
        <div class="page-common">
            <div class="left">
                <h1 class="pagetitle-box">
                    <BookMark></BookMark>
                    {{ viewNm }}
                </h1>
                <ul class="navi-box">
                    <li v-for="(p, index) in this.pathArray" :key="index"><a>{{ p }}</a></li>
                </ul>
            </div>
            <div class="right">
                <div class="pagebutton-box">
                    <ul>
                        <slot name="buttonComponent"></slot>
                    </ul>
                </div>
            </div>
        </div>
        <div class="page-contents">
            <div class="search-wrap">
                <section class="search-box">
                    <slot name="searchComponent"></slot>
                </section>
            </div>
            <slot name="gridComponent" :treeDoubleGridRef="treeDoubleGridRef"></slot>
        </div>
    </div>
</template>

<script>
import BookMark from '@/components/BookMarkComponent.vue';
export default {
    created() {
        if (this.$router.currentRoute.value.meta != undefined) {
            const pathValue = this.$router.currentRoute.value.meta.pathfullname;
            this.pathArray = pathValue.split('>');
        }
    },
    data() {
        return {
            pathArray: [],
            treeDoubleGridRef: null
        }
    },
    mounted() {
        this.treeDoubleGridRef = this.$refs.treeDoubleGridRef;
    },
    components: {
        BookMark
    },
    props: {
        viewNm: {
            default: () => ''
        }
    },
}
</script>