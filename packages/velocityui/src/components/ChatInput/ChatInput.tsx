'use client'

import React, { useRef, useCallback, useEffect } from 'react'
import styles from './ChatInput.module.css'

export interface ChatInputProps extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'onChange'> {
  value?: string
  onChange?: (value: string) => void
  onSend?: (value: string) => void
  onAttach?: () => void
  maxRows?: number
  leftSlot?: React.ReactNode
  rightSlot?: React.ReactNode
  showSendButton?: boolean
  sendOnEnter?: boolean
}

function SendIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  )
}

export const ChatInput = React.forwardRef<HTMLTextAreaElement, ChatInputProps>(
  (
    {
      value,
      defaultValue,
      onChange,
      onKeyDown,
      onSend,
      onAttach,
      maxRows = 5,
      leftSlot,
      rightSlot,
      showSendButton = true,
      sendOnEnter = true,
      placeholder = 'Type a message…',
      disabled,
      className,
      ...props
    },
    ref
  ) => {
    const textareaRef = useRef<HTMLTextAreaElement>(null)
    React.useImperativeHandle(ref, () => textareaRef.current!)
    const [draft, setDraft] = React.useState(String(defaultValue ?? ''))
    const text = value ?? draft

    const adjustHeight = useCallback(() => {
      const el = textareaRef.current
      if (!el) return
      el.style.height = 'auto'
      const lineHeight = parseFloat(getComputedStyle(el).lineHeight) || 20
      const maxHeight = lineHeight * maxRows
      el.style.height = `${Math.min(el.scrollHeight, maxHeight)}px`
    }, [maxRows, textareaRef])

    useEffect(() => {
      adjustHeight()
    }, [text, adjustHeight])

    const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (value === undefined) setDraft(e.target.value)
      onChange?.(e.target.value)
    }

    const handleSend = () => {
      if (!disabled && text.trim() && onSend) {
        onSend(text.trim())
        if (value === undefined) setDraft('')
        textareaRef.current?.focus()
      }
    }

    const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      onKeyDown?.(e)
      if (onSend && sendOnEnter && e.key === 'Enter' && !e.shiftKey && !e.defaultPrevented && !e.nativeEvent.isComposing) {
        e.preventDefault()
        handleSend()
      }
    }

    const rootClasses = [styles.root, disabled ? styles.disabled : '', className ?? '']
      .filter(Boolean)
      .join(' ')

    return (
      <div className={rootClasses}>
        {leftSlot && <div className={styles.slot}>{leftSlot}</div>}
        {onAttach && (
          <button type="button" className={styles.attachButton} aria-label="Attach file" disabled={disabled} onClick={onAttach}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
              <path d="m20 11-9 9a5.66 5.66 0 0 1-8-8L13 2a4.24 4.24 0 1 1 6 6L9 18a2.12 2.12 0 0 1-3-3l9-9" />
            </svg>
          </button>
        )}
        <textarea
          ref={textareaRef}
          className={styles.textarea}
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={placeholder}
          disabled={disabled}
          rows={1}
          {...props}
        />
        {rightSlot && <div className={styles.slot}>{rightSlot}</div>}
        {showSendButton && (
          <button
            type="button"
            className={styles.sendButton}
            onClick={handleSend}
            disabled={disabled || !onSend || !text.trim()}
            aria-label="Send message"
          >
            <SendIcon />
          </button>
        )}
      </div>
    )
  }
)

ChatInput.displayName = 'ChatInput'
