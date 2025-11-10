import './LoadingIndicator.css'

const LoadingIndicator = () => {
  return (
    <div 
      className="loading-indicator"
      role="status"
      aria-live="polite"
      aria-label="ממתין לתגובה"
    >
      <div className="loading-indicator__dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
      <span className="loading-indicator__text">הבוט כותב...</span>
    </div>
  )
}

export default LoadingIndicator

