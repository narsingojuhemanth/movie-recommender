# Couple Movie Recommender 🎬💕

An AI-powered movie recommendation app that helps couples find movies they'll both love!

## Features
- Analyzes both partners' favorite movies
- AI-powered taste profile matching
- Compatibility scores for each recommendation
- Optional filters (era, mood, language, duration, popularity)
- Beautiful, romantic UI

## Setup

### Option 1: Run Locally (Simple)

1. Download all files to a folder
2. Open `index.html` in your web browser
3. Enter your Anthropic API key (get one at https://console.anthropic.com/)
4. Start finding perfect movies!

**Note:** This runs entirely in your browser - no server needed!

### Option 2: Run with Local Server
```bash
# Using Python
python -m http.server 8000

# Using Node.js
npx http-server

# Then visit http://localhost:8000
```

### Option 3: Deploy to GitHub Pages

1. Create a new repository on GitHub
2. Upload `index.html`, `app.js`, and `README.md`
3. Go to Settings → Pages
4. Select "main" branch as source
5. Save and visit your site at `https://yourusername.github.io/repo-name`

## Getting an API Key

1. Visit https://console.anthropic.com/
2. Sign up or log in
3. Go to API Keys section
4. Create a new key
5. Copy and paste into the app

**Note:** Keep your API key private! Don't share it or commit it to public repositories.

## Project Preview
<img width="1554" height="735" alt="image" src="https://github.com/user-attachments/assets/1acf9d60-9b96-472e-8595-f52e9e42655f" />
<img width="1007" height="852" alt="image" src="https://github.com/user-attachments/assets/9d68a45e-a82b-411f-9655-f6649470f446" />


## Usage

1. Person A enters their favorite movie
2. Person B enters their favorite movie
3. (Optional) Adjust filters for era, mood, language, etc.
4. Click "Find Perfect Movies"
5. Get 5-10 personalized recommendations with compatibility scores!

## Tech Stack
- React 18
- Tailwind CSS
- Anthropic Claude API
- Lucide Icons

## License

MIT License - feel free to use and modify!
