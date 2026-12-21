<template>
    <div class="chatbot">
        <div v-if="isOpen"> 
            <div class="chatPanel">
                <div class="chatHeader">
                    <span>Ask about Evin!</span>
                    <button class="closeBtn" @click="isOpen=false">X</button>
                </div>
                <div class="chatMessages" ref="chatMessages">
                    <div v-for="(msg,i) in messages" :key="i" class="chatMessage" :class="msg.role">
                    {{ msg.welcomeMessage? $t(msg.welcomeMessage):msg.content }}
                    </div>
                    <div class="chatMessage assistant" v-if="isLoading">
                        ...
                    </div>
                </div>
                <div class="chatInputRow">
                    <input v-model="draft"
                    class="chatInput"
                    placeholder="Type your question..."
                    @keyup.enter="send"/>
                    <button class="sendBtn" @click="send" :disabled="isLoading">Send</button>
                </div>
            </div>
        </div>
        <button v-else @click="isOpen=true" class="chatToggle">...</button>
    </div>

</template>

<script setup>
    import {ref,nextTick} from 'vue'
    const isOpen = ref(false)
    const draft = ref('')
    const isLoading = ref(false)
    const chatMessages = ref(null)
    const WORKER_URL =  'https://chatbot-worker.evinwoon.workers.dev'

    const messages = ref(
        [{
            role:'assistant', welcomeMessage:'ChatBot.welcomeMessage'
        }]
    )

        async function send(){
            const text = draft.value.trim()
            if (!text || isLoading.value) return

            messages.value.push({role:"user", content:text})
            draft.value = ''
            isLoading.value=true
            scrollToBottom()

            try{
                const res = await fetch(WORKER_URL,{
                    method: "POST",
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ message: text }),
                })
                const data = await res.json()
                messages.value.push({
                    role:"assistant",
                    content:data.reply
                })

            } catch (err){
                messages.value.push({
                    role:"assistant",
                    content:"Sorry! Something went wrong."
                })
            }finally{
                isLoading.value = false
                scrollToBottom()
            }
        }

        async function scrollToBottom() {
            await nextTick()
            chatMessages.value.scrollTop = chatMessages.value.scrollHeight
        }

        
</script>



<style scoped>
/* @import '../assets/css/chatbot.css'; */
.chatbot{
    position: fixed;
    right:1.5rem;
    bottom:1.5rem;
    z-index:100;
}

.chatToggle{
    width: 3.5rem;
    height: 3.5rem;
    border-radius: 50%;
    border: 0.15em solid black;
    background: rgb(248, 53, 53);
    box-shadow: 2px 2px 5px black;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
}

.chatPanel{
    display: flex;
    flex-direction: column;
    height: min(30rem,70vh);
    width: min(22rem,calc(100vw - 3rem));
    background: rgba(0, 0, 0, 0.9);
    color: white;
    border-radius: 1rem;
    box-shadow: 0 0 1.5em rgb(69, 69, 69);
    overflow: hidden;
}

.chatHeader{
    display: flex;
    justify-content: space-between;
    padding: 1rem;
    background: rgba(107,39,0,0.8);
}
.closeBtn{
    background:none;
    border: none;
    color: white;
    cursor: pointer;
}

.chatMessages{
    display: flex;
    overflow-y: auto;
    flex: 1;
    flex-direction: column;
    padding: 1rem;
    gap: 0.5rem;
}

.chatMessage{
    max-width: 80%;
    padding: 0.5rem;
    border-radius: 0.75rem;
    line-height:1.3;
    color: black;
    overflow-wrap: break-word;
}

.chatMessage.assistant{
    align-self: flex-start;
    background: rgba(255,255,255,0.8);
}

.chatMessage.user{
    align-self: flex-end;
    background: #3c84cecc;
}

.chatInputRow {
    display: flex;
    gap: 0.5rem;
    padding: 0.75rem;
    border-top: 1px solid rgba(255, 255, 255, 0.2); 
}

.chatInput {
    flex: 1;
    min-width: 0;
    padding: 0.5rem 0.75rem;
    border-radius: 1rem;
    border: none;
    font-size: 1rem;
}

.sendBtn {
    padding: 0.5rem 1rem;
    border-radius: 1rem;
    border: none;
    cursor: pointer;
}

</style>