import dayjs from 'dayjs'
import './MessageBubble.css'

const MessageBubble = ({ message }) => {
  const isUser = message.sender === 'user'
  const isError = message.isError
  const timestamp = message.timestamp ? dayjs(message.timestamp).format('HH:mm') : null
  
  return (
    <div 
      className={`message-bubble ${isUser ? 'message-bubble--user' : 'message-bubble--ai'} ${isError ? 'message-bubble--error' : ''}`}
      role="article"
      aria-label={isUser ? 'הודעה שלך' : isError ? 'הודעת שגיאה' : 'תגובת הבוט'}
    >
      <div className="message-bubble__content">
        {message.text}
      </div>
      {timestamp && (
        <div className="message-bubble__timestamp" aria-label={`נשלח ב-${timestamp}`}>
          {timestamp}
        </div>
      )}
    </div>
  )
}

export default MessageBubble
