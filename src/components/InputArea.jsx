import { useState, useRef, useEffect } from 'react'
import SendButton from './SendButton'
import './InputArea.css'

const InputArea = ({ onSendMessage, disabled = false }) => {
  const [inputValue, setInputValue] = useState('')
  const textareaRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (inputValue.trim() && !disabled) {
      onSendMessage(inputValue)
      setInputValue('')
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto'
      }
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const handleInputChange = (e) => {
    if (disabled) return
    setInputValue(e.target.value)
    // Auto-resize textarea
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
    }
  }

  // Reset textarea height when disabled
  useEffect(() => {
    if (disabled && textareaRef.current) {
      textareaRef.current.style.height = 'auto'
    }
  }, [disabled])

  // Focus textarea on mount for better accessibility
  useEffect(() => {
    if (textareaRef.current && !disabled) {
      textareaRef.current.focus()
    }
  }, [disabled])

  return (
    <form 
      className="input-area" 
      onSubmit={handleSubmit}
      aria-label="טופס שליחת הודעה"
    >
      <div className="input-area__wrapper">
        <textarea
          ref={textareaRef}
          className="input-area__input"
          value={inputValue}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder={disabled ? "ממתין לתגובה..." : "הקלד הודעה..."}
          rows="1"
          disabled={disabled}
          aria-label="שדה הקלדת הודעה"
          aria-required="true"
          aria-disabled={disabled}
          aria-describedby="input-help-text"
          tabIndex={0}
        />
        <span id="input-help-text" className="sr-only">
          הקלד הודעה ולחץ Enter או לחץ על כפתור השליחה
        </span>
        <SendButton 
          onClick={handleSubmit} 
          disabled={!inputValue.trim() || disabled}
          aria-label="שלח הודעה"
          tabIndex={0}
        />
      </div>
    </form>
  )
}

export default InputArea
