<script setup>
    import {ref} from 'vue'
    const isOpen = ref(false)

    const messages = ref(
        [{
            role:'assistant', content:"Hi! im Evin's AI assistant. Ask me anything about himajengjanjgnajngjkajkdgbakjdgbkjakjgakjdgjkadbgkjabdkjgbajejfu!"
        },{
            role:'user', content:"Hi! im Evin's AI assistant. Ask me anything about himajengjanjgnajngjkajkdgbakjdgbkjakjgakjdgjkadbgkjabdkjgbajejfu!"
        },{
            role:'assistant', content:"Hi! im Evin's AI assistant. Ask me anything about himajengjanjgnajngjkajkdgbakjdgbkjakjgakjdgjkadbgkjabdkjgbajejfu!"
        }]
    )
</script>
<template>
    <div class="chatbot">
        <div v-if="isOpen"> 
            <div class="chatPanel">
                <div class="chatHeader">
                    <span>Ask about Evin!</span>
                    <button class="closeBtn" @click="isOpen=false">X</button>
                </div>
                <div class="chatMessages">
                    <div v-for="(msg,i) in messages" :key="i" class="chatMessage" :class="msg.role">
                    {{ msg.content }}
                    </div>
                </div>
            </div>
        </div>
        <button v-else @click="isOpen=true" class="chatToggle">...</button>
    </div>

</template>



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
    background: rgb(248, 53, 53);
    box-shadow: 2px 2px 5px black;
    color: white;
    font-size: 1.5rem;
    cursor: pointer;
}

.chatPanel{
    height: min(30rem,70vh);
    width: min(22rem,calc(100vw - 3rem));
    display: flex;
    flex-direction: column;
    background: rgba(0, 0, 0, 0.9);
    color: white;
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
    background: rgba(60,132,206,0.8);
}

</style>