# Veritas Research Platform

A high-performance AI-powered research assistant helping researchers discover trustworthy, verified sources.

## Tech Stack
- **Frontend**: React 19, Tailwind CSS (Typography)
- **AI**: Google Gemini 2.0 (via @google/genai)
- **Icons**: Lucide React
- **Markdown**: Marked.js

## How to push to your GitHub repository

Follow these steps in your local terminal to push this project to `https://github.com/vardishrayapudi-beep/vardhish`:

1. **Initialize Git** (if not already done):
   ```bash
   git init
   ```

2. **Add the remote repository**:
   ```bash
   git remote add origin https://github.com/vardishrayapudi-beep/vardhish.git
   ```

3. **Stage your files**:
   ```bash
   git add .
   ```

4. **Commit the changes**:
   ```bash
   git commit -m "Initial commit: Veritas Research Platform with Gemini AI"
   ```

5. **Push to GitHub**:
   ```bash
   # If your default branch is 'main'
   git branch -M main
   git push -u origin main
   ```

## Local Development
This project uses ES6 modules and an `importmap`. To run it locally, use a simple static file server (like `npx serve` or Live Server in VS Code) to serve the `index.html` file.

*Note: Ensure you have your `API_KEY` configured in your environment for the AI features to work.*
