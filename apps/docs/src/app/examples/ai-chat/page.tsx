'use client'

import { useState, useRef, useEffect } from 'react'
import {
  ChatWindow,
  ChatHeader,
  ChatBubble,
  ChatInput,
  ChatTimestamp,
  TypingIndicator,
  Button,
  Title,
  Badge,
} from '@velocityuikit/velocityui'

interface Message {
  id: number
  variant: 'sent' | 'ai' | 'system'
  text: string
  timestamp: string
  isStreaming?: boolean
}

const suggestions = [
  'Explain how React hooks work',
  'Write a Python function to sort a list',
  'What is the difference between REST and GraphQL?',
  'Help me debug a CSS layout issue',
]

function replyTo(text: string) {
  if (/python|sort/i.test(text)) return 'Use Python’s sorted() to make a new list. For example, def sort_items(items): return sorted(items) leaves the original list unchanged.'
  if (/css|layout/i.test(text)) return 'Check the box model in the browser inspector. If a grid column overflows, try minmax(0, 1fr) and set min-width to zero on the child.'
  if (/graphql|rest\b/i.test(text)) return 'A REST API typically exposes resources at separate URLs. In GraphQL, a query specifies the fields the client needs, such as a project name and the names of its contributors.'
  if (/react|hook/i.test(text)) return 'React hooks let a component keep state between renders. For a counter, useState(0) returns the current count and a function that updates it. Call that function in the button’s click handler.'
  return 'This demo has a few scripted replies. Ask about React hooks, sorting a list in Python, REST and GraphQL, or a CSS layout issue.'
}

function BotAvatar() {
  return (
    <div
      style={{
        width: '2rem',
        height: '2rem',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '0.875rem',
        fontWeight: 700,
      }}
      className="bg-vui-primary text-white"
    >
      AI
    </div>
  )
}

export default function AiChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: 0, variant: 'system', text: 'Conversation started', timestamp: '' },
    {
      id: 1,
      variant: 'ai',
      text: "Choose a topic below to try the chat interface.",
      timestamp: 'Just now',
    },
  ])
  const [inputValue, setInputValue] = useState('')
  const [isThinking, setIsThinking] = useState(false)
  const pending = useRef<ReturnType<typeof setTimeout>>()
  const streaming = useRef<ReturnType<typeof setInterval>>()
  const stop = () => {
    clearTimeout(pending.current)
    clearInterval(streaming.current)
  }
  useEffect(() => stop, [])

  const handleSend = (text: string) => {
    const userMsg: Message = {
      id: Date.now(),
      variant: 'sent',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
    setMessages((prev) => [...prev, userMsg])
    setInputValue('')
    setIsThinking(true)

    const streamingId = Date.now() + 1
    const fullResponse = replyTo(text)

    pending.current = setTimeout(() => {
      setIsThinking(false)
      setMessages((prev) => [
        ...prev,
        {
          id: streamingId,
          variant: 'ai',
          text: '',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isStreaming: true,
        },
      ])

      let charIndex = 0
      streaming.current = setInterval(() => {
        charIndex += 3
        if (charIndex >= fullResponse.length) {
          charIndex = fullResponse.length
          clearInterval(streaming.current)
          setMessages((prev) =>
            prev.map((m) =>
              m.id === streamingId ? { ...m, text: fullResponse, isStreaming: false } : m,
            ),
          )
        } else {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === streamingId ? { ...m, text: fullResponse.slice(0, charIndex) } : m,
            ),
          )
        }
      }, 20)
    }, 1500)
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex items-center gap-3">
          <Title as="h1" size="xl">
            AI Assistant
          </Title>
          <Badge variant="primary" size="sm">
            Simulation
          </Badge>
        </div>
        <p className="mt-2 text-vui-text-muted">
          Choose a prompt to watch a scripted response stream into the conversation.
        </p>
      </div>

      <div
        className="overflow-hidden rounded-xl border border-vui-border"
        style={{ height: '34rem' }}
      >
        <ChatWindow
          header={
            <ChatHeader
              title="AI Assistant"
              subtitle="Always available"
              avatar={<BotAvatar />}
              status="online"
              actions={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    stop()
                    setIsThinking(false)
                    setInputValue('')
                    setMessages([
                      {
                        id: Date.now(),
                        variant: 'system',
                        text: 'Conversation cleared',
                        timestamp: '',
                      },
                      {
                        id: Date.now() + 1,
                        variant: 'ai',
                        text: 'Fresh start! What would you like to explore?',
                        timestamp: new Date().toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        }),
                      },
                    ])
                  }}
                >
                  New Chat
                </Button>
              }
            />
          }
          footer={
            <div className="flex flex-col gap-2">
              {messages.length <= 2 && (
                <div className="flex flex-wrap gap-2 px-1">
                  {suggestions.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => handleSend(s)}
                      className="rounded-lg border border-vui-border bg-vui-surface px-3 py-1.5 text-xs text-vui-text-muted transition-colors hover:border-vui-primary hover:text-vui-primary"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <ChatInput
                value={inputValue}
                onChange={setInputValue}
                onSend={handleSend}
                aria-label="Message the demo assistant"
                placeholder="Ask anything…"
                disabled={isThinking || messages.some(message => message.isStreaming)}
              />
            </div>
          }
        >
          <ChatTimestamp>Today</ChatTimestamp>
          {messages.map((msg) => (
            <ChatBubble
              key={msg.id}
              variant={msg.variant as 'sent' | 'ai' | 'system'}
              timestamp={msg.timestamp || undefined}
              username={msg.variant === 'ai' ? 'Assistant' : undefined}
              avatar={msg.variant === 'ai' ? <BotAvatar /> : undefined}
              isStreaming={msg.isStreaming}
            >
              {msg.text}
            </ChatBubble>
          ))}
          {isThinking && <TypingIndicator users={['Assistant']} />}
        </ChatWindow>
      </div>
    </div>
  )
}
