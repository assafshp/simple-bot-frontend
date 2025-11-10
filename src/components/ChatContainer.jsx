import { useState, useEffect, useRef } from 'react'
import MessageList from './MessageList'
import InputArea from './InputArea'
import LoadingIndicator from './LoadingIndicator'
import { callCompletionApi } from '../services/mockApi'
import { generateTransactionId } from '../utils/transactionId'
import { getErrorMessage } from '../utils/errorMessages'
import './ChatContainer.css'

const STORAGE_KEY = 'insurance-chatbot-messages'
const STORAGE_TRANSACTION_KEY = 'insurance-chatbot-transaction-id'

const ChatContainer = () => {
  // Load messages from localStorage on mount
  const [messages, setMessages] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored)
        // Convert timestamp strings back to Date objects
        return parsed.map(msg => ({
          ...msg,
          timestamp: new Date(msg.timestamp)
        }))
      }
    } catch (error) {
      console.error('Error loading messages from localStorage:', error)
    }
    return []
  })

  const [isLoading, setIsLoading] = useState(false)
  const [transactionId] = useState(() => {
    // Try to load existing transaction ID, or generate new one
    try {
      const stored = localStorage.getItem(STORAGE_TRANSACTION_KEY)
      if (stored) {
        return stored
      }
    } catch (error) {
      console.error('Error loading transaction ID:', error)
    }
    const newId = generateTransactionId()
    try {
      localStorage.setItem(STORAGE_TRANSACTION_KEY, newId)
    } catch (error) {
      console.error('Error saving transaction ID:', error)
    }
    return newId
  })
  const messagesEndRef = useRef(null)

  // Save messages to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages))
    } catch (error) {
      console.error('Error saving messages to localStorage:', error)
    }
  }, [messages])

  // Auto-scroll to bottom when new messages arrive
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, isLoading])

  const handleSendMessage = async (text) => {
    if (!text.trim() || isLoading) return

    const userMessage = {
      id: Date.now().toString(),
      text: text.trim(),
      sender: 'user',
      timestamp: new Date()
    }

    // Add user message immediately
    setMessages(prev => [...prev, userMessage])
    setIsLoading(true)

    try {
      // Build conversation history array (just the text content)
      const conversationHistory = messages
        .filter(msg => msg.sender === 'user' || msg.sender === 'ai')
        .map(msg => msg.text)

      // Call API
      const response = await callCompletionApi(
        userMessage.text,
        conversationHistory,
        transactionId
      )

      // Add AI response
      const aiMessage = {
        id: (Date.now() + 1).toString(),
        text: response.response,
        sender: 'ai',
        timestamp: new Date()
      }

      setMessages(prev => [...prev, aiMessage])
    } catch (error) {
      // Log error for debugging
      console.error('API Error:', error)
      
      // Get user-friendly Hebrew error message
      const errorText = getErrorMessage(error)
      
      // Add error message as AI message
      const errorMessage = {
        id: (Date.now() + 1).toString(),
        text: errorText,
        sender: 'ai',
        timestamp: new Date(),
        isError: true
      }

      setMessages(prev => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const handleClearChat = () => {
    if (window.confirm('האם אתה בטוח שברצונך למחוק את כל ההודעות?')) {
      setMessages([])
      const newTransactionId = generateTransactionId()
      try {
        localStorage.setItem(STORAGE_TRANSACTION_KEY, newTransactionId)
        localStorage.removeItem(STORAGE_KEY)
      } catch (error) {
        console.error('Error clearing localStorage:', error)
      }
      // Force reload to get new transaction ID
      window.location.reload()
    }
  }

  return (
    <div className="chat-container">
      <div className="chat-container__header">
        <h1 className="chat-container__title">בוט ביטוח</h1>
        {messages.length > 0 && (
          <button
            className="chat-container__clear-button"
            onClick={handleClearChat}
            aria-label="נקה שיחה"
            title="נקה שיחה"
            type="button"
            tabIndex={0}
          >
            <span aria-hidden="true">🗑️</span>
            <span>נקה שיחה</span>
          </button>
        )}
      </div>
      <div className="chat-container__messages-wrapper">
        <MessageList messages={messages} />
        {isLoading && <LoadingIndicator />}
        <div ref={messagesEndRef} />
      </div>
      <InputArea onSendMessage={handleSendMessage} disabled={isLoading} />
    </div>
  )
}

export default ChatContainer
