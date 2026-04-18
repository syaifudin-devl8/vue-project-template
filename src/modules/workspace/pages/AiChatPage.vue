<script setup>
import { ref } from 'vue'

import PageHeader from '@/components/ui/PageHeader.vue'
import SectionCard from '@/components/ui/SectionCard.vue'
import { useAiChat } from '@/modules/workspace/composables/useAiChat'

const {
  activeThread,
  activeThreadId,
  createThread,
  input,
  isResponding,
  selectThread,
  sendPrompt,
  suggestedPrompts,
  threads,
} = useAiChat()

const historyVisible = ref(true)
</script>

<template>
  <div>
    <PageHeader
      description="Halaman AI chat internal untuk production template. Cocok sebagai tempat integrasi assistant operasional, customer support copilot, atau internal knowledge helper."
      eyebrow="AI Workspace"
      title="AI Chat"
    >
      <template #actions>
        <v-btn
          prepend-icon="mdi-history"
          rounded="lg"
          variant="text"
          @click="historyVisible = !historyVisible"
        >
          {{ historyVisible ? 'Hide History' : 'Show History' }}
        </v-btn>
        <v-btn color="#111827" prepend-icon="mdi-plus" rounded="lg" variant="flat" @click="createThread">
          New Chat
        </v-btn>
      </template>
    </PageHeader>

    <div class="chat-layout">
      <SectionCard class="chat-main" subtitle="AI assistant simulation area" title="Chat window">
        <div class="chat-window">
          <div class="prompt-chips">
            <v-chip
              v-for="prompt in suggestedPrompts"
              :key="prompt"
              rounded="pill"
              variant="tonal"
              @click="sendPrompt(prompt)"
            >
              {{ prompt }}
            </v-chip>
          </div>

          <div class="messages">
            <div
              v-for="message in activeThread?.messages ?? []"
              :key="message.id"
              class="message"
              :class="`message--${message.role}`"
            >
              <p class="message__role">{{ message.role === 'assistant' ? 'Assistant' : 'You' }}</p>
              <p class="message__text">{{ message.content }}</p>
            </div>
          </div>

          <div class="composer">
            <v-textarea
              v-model="input"
              auto-grow
              hide-details
              max-rows="5"
              placeholder="Type your prompt..."
              rows="2"
              rounded="xl"
              variant="outlined"
            />
            <div class="composer__actions">
              <span class="composer__status">{{ isResponding ? 'Assistant is responding...' : 'Simulation ready' }}</span>
              <v-btn color="#111827" prepend-icon="mdi-send-outline" rounded="lg" variant="flat" @click="sendPrompt()">
                Send
              </v-btn>
            </div>
          </div>
        </div>
      </SectionCard>

      <SectionCard
        v-if="historyVisible"
        class="chat-history"
        subtitle="Persistent local conversation list"
        title="History"
      >
        <div class="conversation-list">
          <button
            v-for="thread in threads"
            :key="thread.id"
            class="conversation-item"
            :class="{ 'conversation-item--active': thread.id === activeThreadId }"
            type="button"
            @click="selectThread(thread.id)"
          >
            <span class="conversation-item__title">{{ thread.title }}</span>
            <span class="conversation-item__meta">{{ thread.messages.length }} messages</span>
          </button>
        </div>
      </SectionCard>
    </div>
  </div>
</template>

<style scoped>
.chat-layout {
  display: grid;
  gap: 18px;
}

@media (min-width: 1200px) {
  .chat-layout {
    grid-template-columns: minmax(0, 1fr) 320px;
  }
}

.chat-main,
.chat-history {
  height: 100%;
}

.conversation-list {
  display: grid;
  gap: 10px;
}

.conversation-item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  padding: 12px 14px;
  border: 1px solid #e5e7eb;
  border-radius: 16px;
  background: #ffffff;
  text-align: left;
  transition: border-color 0.2s ease, background-color 0.2s ease;
}

.conversation-item--active {
  border-color: #111827;
  background: #f9fafb;
}

.conversation-item__title,
.conversation-item__meta,
.message__role,
.message__text,
.composer__status {
  margin: 0;
}

.conversation-item__title,
.message__role {
  color: #111827;
  font-weight: 600;
}

.conversation-item__meta,
.composer__status {
  color: #6b7280;
}

.chat-window {
  display: grid;
  gap: 14px;
}

.prompt-chips {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
}

.messages {
  display: grid;
  gap: 14px;
  min-height: 420px;
  max-height: 58vh;
  overflow: auto;
  padding-right: 4px;
}

.message {
  max-width: 78%;
  padding: 13px 15px;
  border-radius: 18px;
}

.message--assistant {
  background: #f3f4f6;
}

.message--user {
  margin-left: auto;
  background: #111827;
  color: #ffffff;
}

.message--user .message__role,
.message--user .message__text {
  color: #ffffff;
}

.message__text {
  margin-top: 8px;
  line-height: 1.6;
}

.composer {
  padding-top: 4px;
}

.composer__actions {
  display: flex;
  gap: 12px;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
}

@media (max-width: 600px) {
  .message {
    max-width: 100%;
  }

  .composer__actions {
    align-items: flex-start;
    flex-direction: column;
  }

  .chat-layout {
    gap: 14px;
  }

  .messages {
    min-height: 320px;
    max-height: none;
  }
}
</style>
