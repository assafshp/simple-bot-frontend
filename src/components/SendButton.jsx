import './SendButton.css'

const SendButton = ({ onClick, disabled, ...props }) => {
  return (
    <button
      type="submit"
      className={`send-button ${disabled ? 'send-button--disabled' : ''}`}
      onClick={onClick}
      disabled={disabled}
      aria-label="שלח הודעה"
      {...props}
    >
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M22 2L11 13"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M22 2L15 22L11 13L2 9L22 2Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

export default SendButton

