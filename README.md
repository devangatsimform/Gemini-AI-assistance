# Gemini AI Assistant

A modern React application powered by Google's Gemini AI models.

## Features

- Interactive chat interface with Google's Gemini AI
- Text-to-Image generation using Gemini Imagen
- Real-time AI responses
- Support for Gemini 2.0 Flash model
- Responsive design with Tailwind CSS
- Dark mode support

## Getting Started

### Prerequisites

- Node.js (v16 or newer)
- NPM or Yarn
- Google Gemini API Key (get one from [Google AI Studio](https://aistudio.google.com/apikey))

### Setup

1. Install dependencies
```bash
npm install
```

2. Create a `.env.local` file in the root directory and add your Gemini API key:
```
NEXT_PUBLIC_GEMINI_API_KEY=your_api_key_here
```

Alternatively, you can input your API key directly in the application's interface.

3. Run the development server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## How It Works

This application uses the Google Generative AI SDK to communicate with the Gemini API. The user interface is built with React and styled with Tailwind CSS.

### Text Chat

When a user sends a message in the chat interface:
1. The message is added to the chat history
2. The message is sent to the Gemini API
3. The application receives and displays the response from Gemini

### Image Generation

When a user submits a prompt for image generation:
1. The prompt is sent to the Gemini Imagen API
2. The API generates an image based on the text description
3. The application displays the generated image
4. Users can download the generated image

## API Integration

The application communicates with Google's Gemini API using their official JavaScript SDK. Here's an example of the API request structure:

```javascript
// Example API request
curl "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent" \
  -H 'Content-Type: application/json' \
  -H 'X-goog-api-key: YOUR_API_KEY' \
  -X POST \
  -d '{
    "contents": [
      {
        "parts": [
          {
            "text": "Your question or prompt here"
          }
        ]
      }
    ]
  }'
```

## Technologies Used

- [Next.js](https://nextjs.org/) - React framework
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- [Google Generative AI SDK](https://www.npmjs.com/package/@google/generative-ai) - SDK for interacting with Google's AI models
