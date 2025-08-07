# VisuLaw AI Pro

VisuLaw AI Pro is an advanced platform for creating professional legal visualizations using a powerful, modular prompt engine and Google's Gemini AI. It allows legal professionals to transform complex legal information into clear, compelling visual formats like timelines, organograms, and strategic maps.

## Key Features

- **Modular Prompt System**: Prompts are defined in individual, structured files, making them easy to create, modify, and scale.
- **Dynamic Generation**: The UI allows for real-time customization of visual style, complexity, color schemes, and more.
- **Rich Template Library**: A gallery of pre-built templates for various legal scenarios (e.g., litigation timelines, contract analysis).
- **Client-Side Caching**: Reduces redundant API calls during a session for improved performance and cost savings.
- **Export Functionality**: Download visualizations as high-resolution PNG images or copy the raw HTML for use in other platforms.

## Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS
- **AI Engine**: Google Gemini API
- **Icons**: Lucide React

## Project Structure

```
src/
├── components/   # React components (TemplateGallery, InputForm, etc.)
├── data/         # Static data, like the list of templates
├── prompts/      # Modular prompt definition files
├── services/     # Core logic (PromptEngine, GeminiApiService, Cache)
├── types/        # TypeScript type definitions
└── main.tsx      # Application entry point
```

## Setup and Running

1.  **Install dependencies:**
    ```bash
    npm install
    ```

2.  **Run the development server:**
    ```bash
    npm run dev
    ```

3.  Open your browser to the URL provided by Vite (usually `http://localhost:5173`).

## 🚨 Important Security Warning

Currently, the Google Gemini **API key is handled entirely on the client-side**. This is a significant security risk and is **not suitable for a production environment**.

Before deploying this application, you **must** refactor the API communication to use a secure backend proxy. The client should make requests to your backend, which then securely attaches the API key and forwards the request to the Google Gemini API. This prevents the API key from being exposed in the user's browser.
