# LinkedIn One-Line Summary Generator

A web application that generates concise one-line summaries from LinkedIn URLs using Google's Gemini 2.5 Flash AI model.

## Features

- 🎯 Simple and intuitive interface
- 🤖 Powered by Gemini 2.5 Flash for AI-generated summaries
- 🔗 Works with LinkedIn posts and profiles
- 📋 One-click copy to clipboard
- ✨ Modern, responsive UI design

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

## Installation

1. Clone the repository or download the project files

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

4. Add your Gemini API key to the `.env` file:

```
GEMINI_API_KEY=your_actual_api_key_here
PORT=3000
GEMINI_MODEL=gemini-1.5-flash
```

Note: You can set `GEMINI_MODEL` to `gemini-2.0-flash-exp` or other available Gemini models. Default is `gemini-1.5-flash`.

## Usage

1. Start the server:

```bash
npm start
```

For development with auto-reload:

```bash
npm run dev
```

2. Open your browser and navigate to `http://localhost:3000`

3. Enter a LinkedIn URL (post or profile) in the input field

4. Click "Generate Summary" and wait for the AI to process the content

5. View your one-line summary and copy it with the copy button

## How It Works

1. User enters a LinkedIn URL
2. The backend uses Puppeteer to scrape the LinkedIn page content
3. The scraped content is sent to Gemini 2.5 Flash API
4. Gemini generates a concise one-line summary
5. The summary is displayed to the user

## Notes

- LinkedIn has strict anti-scraping measures, so some URLs may not work if they require authentication
- The scraping may take 10-30 seconds depending on the page complexity
- Make sure you have a valid Gemini API key with sufficient quota

## Technologies Used

- **Backend**: Node.js, Express
- **Frontend**: HTML, CSS, JavaScript
- **Web Scraping**: Puppeteer
- **AI**: Google Gemini 2.5 Flash API
- **Styling**: Custom CSS with modern design

## License

ISC
