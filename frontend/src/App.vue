<template>
  <RouterView />
  <div id="app" class="flex flex-col h-screen bg-gray-50">
    <ChatContainer />
  </div>
</template>

<script>
import ChatContainer from './components/ChatContainer.vue'
import { RouterView } from 'vue-router'
export default {
  name: 'App',
  components: {
    ChatContainer,
    RouterView
  }
}
</script>