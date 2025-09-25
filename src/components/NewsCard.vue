<template>
  <div class="news-card" @click="onClick">
      <van-row gutter="20">
        <van-col span="16">
            <div class="news-title">{{title}}</div>
            <div class="news-msg">
                <span>{{author}}</span>
                <span>{{date}}</span>
            </div>
        </van-col>
        <van-col span="8">
            <van-image :src="pic" style="height: 100%">
                <template v-slot:error>加载失败</template>
            </van-image>
        </van-col>
     </van-row>
  </div>
</template>

<script>
export default {
    props: {
        title: String,
        author: String,
        date: String,
        pic: String
    },
    setup(props,context) {

        //新闻点击事件
        const onClick = () => {
            
        }

        return {
            onClick
        }
    }
}
</script>

<style scoped>
.news-card{
    box-sizing: border-box;
    padding: 0px 10px;
}
.van-row{
    padding: 15px 0px;
    border-bottom: 1px solid #F7F7F7;
}
.news-title{
    color: #222;
    font-size: 18px;
}
.news-msg{
    font-size: 12px;
    color: #999;
    margin-top: 5px;
}
.news-msg span{
    margin-right: 8px;
}
</style>