/**
 * Error message mapping for Hebrew error messages
 */

export const getErrorMessage = (error) => {
  // If error already has a Hebrew message, use it
  if (error.message && /[\u0590-\u05FF]/.test(error.message)) {
    return error.message
  }

  // Map common error types to Hebrew messages
  const errorMessage = error.message || error.toString()

  // Network errors
  if (errorMessage.includes('network') || errorMessage.includes('Network')) {
    return 'שגיאת רשת. אנא בדוק את החיבור לאינטרנט ונסה שוב.'
  }

  if (errorMessage.includes('timeout') || errorMessage.includes('Timeout')) {
    return 'הבקשה ארכה זמן רב מדי. אנא נסה שוב.'
  }

  if (errorMessage.includes('ECONNREFUSED') || errorMessage.includes('Failed to fetch')) {
    return 'לא ניתן להתחבר לשרת. אנא ודא שהשרת פועל ונסה שוב.'
  }

  // HTTP status errors
  if (errorMessage.includes('404') || errorMessage.includes('Not Found')) {
    return 'השירות המבוקש לא נמצא. אנא נסה שוב מאוחר יותר.'
  }

  if (errorMessage.includes('500') || errorMessage.includes('Internal Server Error')) {
    return 'שגיאת שרת פנימית. אנא נסה שוב מאוחר יותר.'
  }

  if (errorMessage.includes('503') || errorMessage.includes('Service Unavailable')) {
    return 'השירות אינו זמין כרגע. אנא נסה שוב בעוד כמה דקות.'
  }

  // Response parsing errors
  if (errorMessage.includes('JSON') || errorMessage.includes('parse')) {
    return 'שגיאה בעיבוד התשובה מהשרת. אנא נסה שוב.'
  }

  // Generic fallback
  return 'אירעה שגיאה. אנא נסה שוב מאוחר יותר.'
}

