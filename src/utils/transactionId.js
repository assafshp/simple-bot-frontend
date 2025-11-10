import dayjs from 'dayjs'

/**
 * Generate a transaction ID in the format: DD-MM-YYYY-HH:MM
 * Example: 10-11-2025-13:10
 * @returns {string} Transaction ID
 */
export const generateTransactionId = () => {
  return dayjs().format('DD-MM-YYYY-HH:mm')
}

/**
 * Validate transaction ID format
 * @param {string} transactionId - Transaction ID to validate
 * @returns {boolean} True if valid format
 */
export const isValidTransactionId = (transactionId) => {
  const pattern = /^\d{2}-\d{2}-\d{4}-\d{2}:\d{2}$/
  return pattern.test(transactionId)
}

