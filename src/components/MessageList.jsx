import MessageBubble from './MessageBubble'
import './MessageList.css'

const MessageList = ({ messages }) => {
  return (
    <div className="message-list" role="log" aria-live="polite" aria-label="רשימת הודעות">
      {messages.length === 0 ? (
        <div className="empty-state">
          <p>שלום! איך אוכל לעזור לך היום?</p>
        </div>
      ) : (
        messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))
      )}
    </div>
  )
}

export default MessageList
