# Language Translation Tool

## Features

- Enter source text and choose source and target languages.
- Send text to a translation API and display the translated result.
- Swap source and target languages.
- Copy the translated text and show `Copied` after it reaches the clipboard.
- Read the translated text aloud with a play/pause toggle.
- Responsive layout for desktop and mobile screens.

## Run

```bash
npm install
npm run dev
```

The app uses the public MyMemory translation endpoint by default, so no FastAPI backend is required. To use Google Translate, Microsoft Translator, or another provider, update `API_ENDPOINT` and `requestTranslation()` in `src/App.jsx` with the provider's required request format and credentials.
