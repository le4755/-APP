<template>
  <div>
    <!-- 导航栏 -->
    <van-nav-bar left-arrow fixed @click-left="onClickLeft">
      <template #left>
        <van-icon name="arrow-left" size="16" color="#999" />
        <span style="margin-left:10px;">{{result.author_name}}</span>
      </template>
      <template #right>
        <van-icon name="share-o" size="20" color="#999" />
      </template>
    </van-nav-bar>

    <!-- 正文 -->
    <div class="news-body">
      <!-- 新闻标题 -->
      <div class="news-title">{{result.title}}</div>

      <!-- 新闻信息 -->
      <div class="news-msg">
        <span>{{result.author_name}}</span>
        <span>{{result.date}}</span>
      </div>

      <!-- 新闻内容 -->
      <div class="news-content" v-html="result.content"></div>
    </div>
  </div>
</template>

<script>
import { ref } from "vue";
import { useRoute } from "vue-router";
import axios from 'axios';

export default {
  setup() {
    const route = useRoute();
    const id = route.query.id;
    const result = ref({
        title:'',
        author_name: '',
        date: '',
        content: ''
    });

    //获取请求
    axios.get('/api/toutiao/content',{
        params: {
            uniquekey: id,
            key: 'cbbefe84a8bc72b9f9f4c424a8ae8bf0'
        }
    }).then(res=>{
        result.value = res.data.result.detail
    }).catch(err => {

    })

    //点击导航栏左侧按钮
    const onClickLeft = () => {
      window.history.back();
    };

    return {
      onClickLeft,
      result
    };
  },
};
</script>

<style scoped>
.news-body{
    margin-top: 60px ;
    box-sizing: border-box;
    padding: 0px 15px;
}
.news-title{
    font-size: 22px;
    color: #222;
    font-weight: bold;
}
.news-msg{
    font-size: 12px;
    color: #999;
    margin: 10px 0px 20px;
}
.news-msg span{
    margin-right: 10px;
}
</style>