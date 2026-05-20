<template>
    <div class="chat-wrap">
        <div class="messages" ref="msgBox">
        <div
          v-for="(item, index) in messages"
          :key="index"
          class="message-row"
          :class="item.role === 'user' ? 'message-row--user' : 'message-row--ai'"
        >
          <img
            v-if="item.role === 'ai'"
            class="message-avatar"
            :src="avatarAi"
            alt="AI"
          />
          <div class="message-bubble">{{ item.content }}</div>
          <img
            v-if="item.role === 'user'"
            class="message-avatar"
            :src="avatarUser"
            alt="用户"
          />
        </div>
        </div>
        <!-- 输入框 -->
        <textarea v-model="input"
        @keydown.enter.prevent="sendIfEnter"
        placeholder="请输入内容"
        />
       <!-- 点击按钮触发 send() -->
        <button @click="send">
            发送
        </button>
        </div>

</template>

<script setup>
import { ref, nextTick } from 'vue'
import { getAIReply } from '../api/ai'

// 头像图片：放到 public 目录，改文件名即可
const avatarUser = '/a12.jpg'
const avatarAi = '/a14.jpg'

const input = ref('')
const messages = ref([])
const msgBox = ref(null)
function scrollToBottom() {
nextTick (() => {
  if (msgBox.value){
//    把滚动条移动到底部 
  msgBox.value.scrollTop = msgBox.value.scrollHeight
  }
    })
}
// 判断是发送还是换行
function sendIfEnter(e){
    if (!e.shiftKey) send()
}
async function send(){
    const text = input.value.trim()
    if(!text)return
    // 把输入的字段放入切片
    messages.value.push({role:'user',content:text})
    // 清空输入框
    input.value=''

scrollToBottom()
messages.value.push({role:"ai",content:'正在生成回复....'})
scrollToBottom()
try{
    // 等待请求ai
 const replay = await getAIReply(text)
//  找到最后一条ai消息的位置
 const lastIdx = messages.value.map(m => m.role).lastIndexOf('ai')
 if(lastIdx>=0)messages.value[lastIdx].content = replay

}catch(err){
    const lastIdx = messages.value.map(m => m.role).lastIndexOf('ai')
    if (lastIdx >= 0) messages.value[lastIdx].content = '请求失败：' + (err.message || '未知错误')
}
scrollToBottom()

}

</script>

