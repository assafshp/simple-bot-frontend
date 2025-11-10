# API Service

This directory contains the API integration for the chatbot.

## Mock API vs Real API

The app currently uses a **mock API** for development and testing. The mock API simulates the real API behavior with:
- Realistic response delays (500ms - 2000ms)
- Context-aware Hebrew responses
- Occasional error simulation (5% chance)
- Full conversation history support

## Switching to Real API

When the real API is available, simply update `mockApi.js`:

1. Change `USE_MOCK_API` to `false`:
```javascript
const USE_MOCK_API = false // Set to false when real API is available
```

2. Ensure the real API is running at `http://localhost:5000/IHaveQuestion`

3. The real API should accept:
```json
{
  "message": "string (current user message)",
  "messages": ["string", "string", ...],
  "transaction_id": "DD-MM-YYYY-HH:MM"
}
```

4. The real API should return:
```json
{
  "response": "string (AI response)"
}
```

## Mock API Features

The mock API provides:
- **Context-aware responses**: Responds differently based on keywords (פוליסה, תביעה, תשלום, etc.)
- **Conversation context**: Uses conversation history for better responses
- **Realistic delays**: Simulates network latency
- **Error handling**: Occasionally simulates network errors for testing

## Testing

You can test the mock API by:
1. Sending messages in Hebrew
2. Observing the loading indicator
3. Checking console logs for API request details
4. Testing error scenarios (5% chance of error)

