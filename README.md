# Insurance Chatbot - בוט ביטוח

A professional, minimal AI chatbot interface for insurance companies with full Hebrew language support and RTL (right-to-left) layout.

## Features

- ✅ React 18 with Vite
- ✅ Full RTL (right-to-left) layout support
- ✅ Hebrew language interface
- ✅ Minimal, professional UI design
- ✅ Responsive design (mobile & desktop)
- ✅ Accessible components (WCAG 2.2 compliant)
- ✅ Clean component architecture

## Getting Started

### Prerequisites

- Node.js 20.x or higher
- npm 10.x or higher

### Installation

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build

Create a production build:

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/
│   ├── ChatContainer.jsx      # Main chat container component
│   ├── MessageList.jsx        # Message list display
│   ├── MessageBubble.jsx      # Individual message bubble
│   ├── InputArea.jsx          # Message input area
│   ├── SendButton.jsx         # Send button component
│   └── LoadingIndicator.jsx   # Loading indicator component
├── services/
│   └── mockApi.js             # Mock API service (simulates real API)
├── utils/
│   └── transactionId.js       # Transaction ID generation utility
├── App.jsx                    # Main app component
├── main.jsx                   # Application entry point
└── index.css                  # Global styles with RTL support
```

## Mock API

The app currently uses a **mock API** that simulates the real completion API. This allows you to test the full functionality without the backend being available.

**Features:**
- Context-aware Hebrew responses
- Realistic network delays (500ms - 2000ms)
- Conversation history support
- Occasional error simulation for testing

**To switch to the real API:**
1. Open `src/services/mockApi.js`
2. Change `USE_MOCK_API` to `false`
3. Ensure your API is running at `http://localhost:5000/IHaveQuestion`

See `src/services/README.md` for more details.

## Technology Stack

- **React 18.3** - UI library
- **Vite 5.4** - Build tool and dev server
- **Axios** - HTTP client for API calls
- **Day.js** - Date/time utilities for transaction IDs
- **CSS3** - Styling with CSS variables and RTL support

## Current Features

✅ **Completed:**
- React 18 with Vite setup
- Full RTL (right-to-left) layout
- Hebrew language interface
- Minimal, professional UI
- State management for messages and conversation history
- Mock API integration (simulates real API)
- Transaction ID generation
- Loading indicators
- Error handling with Hebrew messages
- Responsive design
- Accessible components

## Next Steps

The following features are planned for future implementation:

- Message timestamps display
- Conversation history persistence (localStorage)
- Enhanced error messages
- Welcome message customization
- Typing indicators
- Message status indicators

## License

Private project

