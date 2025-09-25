import axios from 'axios';
import { ref } from 'vue';
import { Toast } from 'vant';

//聚合数据上申请的用户密钥
// 聚合数据官网地址 https://www.juhe.cn/
const key = 'cbbefe84a8bc72b9f9f4c424a8ae8bf0'

function sendhttp(api: string, query: string) {

    const result = ref<any>(null)

    //加载数据
    const getData = (query: string, toast?: any) => {
        axios.get(api, {
            params: {
                type: query,
                key
            }
        }).then(res => {
            console.log(res.data)
            result.value = res.data.result.data
            if(toast){
                toast.clear()
            }
        }).catch(err=>{
            if(toast){
                toast.clear()
            }
        })

        
    }
    getData(query)

    //切换导航事件
    const tabsChange = (name: string) => {
        getData(name)
    }

    //刷新事件
    const replay = (name: string) => {
        const toast = Toast.loading({
            message: "加载中...",
            forbidClick: true,
            duration: 0,
            loadingType: "spinner",
        });
        getData(name,toast)
    }

    return {
        result,
        tabsChange,
        replay
    }
}

export default sendhttp