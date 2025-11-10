/**
 * Mock API Service
 * Simulates the completion API for development and testing
 */

// Simulate network delay
const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

// Mock responses in Hebrew
const mockResponses = [
  "שלום! אני כאן כדי לעזור לך עם שאלות על הביטוח שלך. איך אוכל לסייע?",
  "אני מבין את השאלה שלך. בואו נבדוק את הפרטים הרלוונטיים.",
  "זה נושא חשוב. אני יכול לעזור לך עם זה. יש לך פרטים נוספים שתרצה לשתף?",
  "תודה על השאלה. בהתאם למדיניות הביטוח שלך, הנה התשובה:",
  "אני מבין את הדאגה שלך. בואו נבדוק את האפשרויות העומדות בפניך.",
  "זה נושא מורכב. אני ממליץ לך לפנות למוקד השירות שלנו לפרטים נוספים.",
  "תבסס על המידע שסיפקת, הנה מה שאני יכול לומר לך:",
  "אני כאן כדי לעזור. יש לך שאלות נוספות?",
]

// Context-aware responses based on keywords
const getContextualResponse = (message, conversationHistory) => {
  const lowerMessage = message.toLowerCase()
  
  // Check for specific keywords and provide relevant responses
  if (lowerMessage.includes('פוליסה') || lowerMessage.includes('ביטוח')) {
    return "אני יכול לעזור לך עם שאלות על הפוליסה שלך. מה תרצה לדעת?"
  }
  
  if (lowerMessage.includes('תביעה') || lowerMessage.includes('תביעות')) {
    return "לגבי תביעות, אני ממליץ לך לפנות למוקד התביעות שלנו בטלפון או דרך האתר. אוכל לעזור לך עם שאלות כלליות."
  }
  
  if (lowerMessage.includes('תשלום') || lowerMessage.includes('חיוב')) {
    return "לגבי תשלומים וחיובים, אני יכול לעזור לך עם שאלות כלליות. לפרטים ספציפיים, אנא פנה למוקד השירות."
  }
  
  if (lowerMessage.includes('שלום') || lowerMessage.includes('היי') || lowerMessage.includes('בוקר')) {
    return "שלום! אני כאן כדי לעזור לך עם כל שאלה הקשורה לביטוח. איך אוכל לסייע?"
  }
  
  // Use conversation history for context
  if (conversationHistory.length > 0) {
    const lastUserMessage = conversationHistory[conversationHistory.length - 1]?.toLowerCase() || ''
    if (lastUserMessage.includes('תודה') || lastUserMessage.includes('תודה רבה')) {
      return "בבקשה! אני כאן תמיד לעזור. יש לך שאלות נוספות?"
    }
  }
  
  // Default: return a random contextual response
  return mockResponses[Math.floor(Math.random() * mockResponses.length)]
}

/**
 * Mock API call that simulates the real completion API
 * @param {string} message - Current user message
 * @param {string[]} messages - Conversation history (array of message strings)
 * @param {string} transactionId - Transaction ID
 * @returns {Promise<{response: string}>}
 */
export const mockCompletionApi = async (message, messages, transactionId) => {
  // Simulate network delay (500ms - 2000ms)
  const delayMs = 500 + Math.random() * 1500
  await delay(delayMs)
  
  // Simulate occasional errors (5% chance)
  if (Math.random() < 0.05) {
    throw new Error('שגיאת רשת. אנא נסה שוב מאוחר יותר.')
  }
  
  // Generate contextual response
  const response = getContextualResponse(message, messages)
  
  // Log the request for debugging
  console.log('Mock API Request:', {
    message,
    messagesCount: messages.length,
    transactionId,
    response
  })
  
  return {
    response: response
  }
}

/**
 * Real API call (for when the actual API is available)
 * @param {string} message - Current user message
 * @param {string[]} messages - Conversation history
 * @param {string} transactionId - Transaction ID
 * @returns {Promise<{response: string}>}
 */
export const realCompletionApi = async (message, messages, transactionId) => {
  const axios = (await import('axios')).default
  
  try {
    const response = await axios.post('http://localhost:5000/IHaveQuestion', {
      message,
      messages,
      transaction_id: transactionId
    }, {
      headers: {
        'Content-Type': 'application/json'
      },
      timeout: 10000 // 10 second timeout
    })
    
    return {
      response: response.data.response || response.data.message || 'לא התקבלה תשובה מהשרת'
    }
  } catch (error) {
    // Re-throw with original error for better error handling
    if (error.response) {
      // Server responded with error status
      const status = error.response.status
      if (status === 404) {
        throw new Error('השירות המבוקש לא נמצא. אנא נסה שוב מאוחר יותר.')
      } else if (status === 500) {
        throw new Error('שגיאת שרת פנימית. אנא נסה שוב מאוחר יותר.')
      } else if (status === 503) {
        throw new Error('השירות אינו זמין כרגע. אנא נסה שוב בעוד כמה דקות.')
      } else {
        throw new Error(`שגיאת שרת: ${status}`)
      }
    } else if (error.request) {
      // Request made but no response
      throw new Error('לא התקבלה תשובה מהשרת. אנא בדוק את החיבור.')
    } else if (error.code === 'ECONNABORTED' || error.message.includes('timeout')) {
      throw new Error('הבקשה ארכה זמן רב מדי. אנא נסה שוב.')
    } else {
      // Error in request setup
      throw error
    }
  }
}

/**
 * Main API function - uses mock by default, can switch to real API
 */
const USE_MOCK_API = true // Set to false when real API is available

export const callCompletionApi = USE_MOCK_API ? mockCompletionApi : realCompletionApi

