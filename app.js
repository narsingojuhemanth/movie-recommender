const { useState } = React;
const { Film, Heart, Sparkles, Search, Filter, X } = lucide;

const CoupleMovieRecommender = () => {
  const [personAMovie, setPersonAMovie] = useState('');
  const [personBMovie, setPersonBMovie] = useState('');
  const [filters, setFilters] = useState({
    era: 'any',
    mood: 'any',
    language: 'any',
    duration: 'any',
    popularity: 'any',
    type: 'regular'
  });
  const [showFilters, setShowFilters] = useState(false);
  const [recommendations, setRecommendations] = useState(null);
  const [loading, setLoading] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [showApiInput, setShowApiInput] = useState(true);

  const analyzeMovies = async () => {
    if (!apiKey.trim()) {
      alert('Please enter your Anthropic API key');
      return;
    }

    if (!personAMovie.trim() || !personBMovie.trim()) {
      alert('Please enter both favorite movies');
      return;
    }

    setLoading(true);
    setRecommendations(null);

    try {
      const filterText = Object.entries(filters)
        .filter(([_, value]) => value !== 'any')
        .map(([key, value]) => `${key}: ${value}`)
        .join(', ');

      const prompt = `Analyze these two favorite movies and recommend 5-10 movies for a couple:

Person A's favorite: ${personAMovie}
Person B's favorite: ${personBMovie}

${filterText ? `Filters applied: ${filterText}` : ''}

Please provide:
1. A brief taste profile analysis explaining what each person seems to enjoy
2. The overlap/common ground between their preferences
3. 5-10 movie recommendations with:
   - Movie title and year
   - A 2-3 sentence explanation of why it fits both tastes
   - A compatibility score (0-100) for how well it matches both preferences
   - OTT platform availability if known

Format your response as JSON with this structure:
{
  "personAProfile": "analysis text",
  "personBProfile": "analysis text",
  "overlap": "common ground text",
  "recommendations": [
    {
      "title": "Movie Title (Year)",
      "explanation": "why it works",
      "compatibilityScore": 85,
      "platform": "Netflix, Prime Video, etc."
    }
  ]
}

Keep recommendations couple-friendly with balanced tone and broad appeal unless filters suggest otherwise.`;

      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': apiKey,
          'anthropic-version': '2023-06-01'
        },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 4000,
          messages: [
            { role: 'user', content: prompt }
          ],
        }),
      });

      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message || 'API request failed');
      }

      const textContent = data.content
        .filter(item => item.type === 'text')
        .map(item => item.text)
        .join('');

      const jsonMatch = textContent.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        setRecommendations(parsed);
        setShowApiInput(false);
      } else {
        throw new Error('Could not parse response');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to generate recommendations: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setPersonAMovie('');
    setPersonBMovie('');
    setFilters({
      era: 'any',
      mood: 'any',
      language: 'any',
      duration: 'any',
      popularity: 'any',
      type: 'regular'
    });
    setRecommendations(null);
  };

  return React.createElement('div', { className: "min-h-screen bg-gradient-to-br from-purple-900 via-pink-800 to-red-900 p-6" },
    React.createElement('div', { className: "max-w-4xl mx-auto" },
      React.createElement('div', { className: "text-center mb-8" },
        React.createElement('div', { className: "flex items-center justify-center gap-3 mb-3" },
          React.createElement(Heart, { className: "text-pink-300", size: 40 }),
          React.createElement(Film, { className: "text-purple-300", size: 40 })
        ),
        React.createElement('h1', { className: "text-4xl font-bold text-white mb-2" }, "Couple Movie Matcher"),
        React.createElement('p', { className: "text-pink-200" }, "Find the perfect movies you'll both love")
      ),

      showApiInput && React.createElement('div', { className: "bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8 mb-6" },
        React.createElement('div', { className: "mb-4" },
          React.createElement('label', { className: "block text-sm font-semibold text-gray-700 mb-2" }, "Anthropic API Key"),
          React.createElement('input', {
            type: 'password',
            value: apiKey,
            onChange: (e) => setApiKey(e.target.value),
            placeholder: "sk-ant-...",
            className: "w-full px-4 py-3 border-2 border-purple-300 rounded-lg focus:outline-none focus:border-purple-500 transition"
          }),
          React.createElement('p', { className: "text-xs text-gray-600 mt-2" }, 
            "Get your API key from ",
            React.createElement('a', { 
              href: "https://console.anthropic.com/", 
              target: "_blank",
              className: "text-purple-600 hover:underline"
            }, "console.anthropic.com")
          )
        )
      ),

      React.createElement('div', { className: "bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8 mb-6" },
        React.createElement('div', { className: "grid md:grid-cols-2 gap-6 mb-6" },
          React.createElement('div', null,
            React.createElement('label', { className: "block text-sm font-semibold text-gray-700 mb-2" }, "Person A's Favorite Movie 🎬"),
            React.createElement('input', {
              type: 'text',
              value: personAMovie,
              onChange: (e) => setPersonAMovie(e.target.value),
              placeholder: "e.g., The Dark Knight",
              className: "w-full px-4 py-3 border-2 border-purple-300 rounded-lg focus:outline-none focus:border-purple-500 transition"
            })
          ),
          React.createElement('div', null,
            React.createElement('label', { className: "block text-sm font-semibold text-gray-700 mb-2" }, "Person B's Favorite Movie 💕"),
            React.createElement('input', {
              type: 'text',
              value: personBMovie,
              onChange: (e) => setPersonBMovie(e.target.value),
              placeholder: "e.g., La La Land",
              className: "w-full px-4 py-3 border-2 border-pink-300 rounded-lg focus:outline-none focus:border-pink-500 transition"
            })
          )
        ),

        React.createElement('button', {
          onClick: () => setShowFilters(!showFilters),
          className: "flex items-center gap-2 text-purple-700 font-medium mb-4 hover:text-purple-900 transition"
        },
          React.createElement(Filter, { size: 20 }),
          showFilters ? 'Hide' : 'Show', ' Optional Filters'
        ),

        showFilters && React.createElement('div', { className: "grid md:grid-cols-3 gap-4 mb-6 p-4 bg-purple-50 rounded-lg" },
          React.createElement('div', null,
            React.createElement('label', { className: "block text-xs font-semibold text-gray-600 mb-1" }, "Era"),
            React.createElement('select', {
              value: filters.era,
              onChange: (e) => setFilters({...filters, era: e.target.value}),
              className: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-purple-500"
            },
              React.createElement('option', { value: "any" }, "Any"),
              React.createElement('option', { value: "latest" }, "Latest (2020+)"),
              React.createElement('option', { value: "modern" }, "Modern (2000-2019)"),
              React.createElement('option', { value: "classic" }, "Classic (Pre-2000)")
            )
          ),
          React.createElement('div', null,
            React.createElement('label', { className: "block text-xs font-semibold text-gray-600 mb-1" }, "Mood"),
            React.createElement('select', {
              value: filters.mood,
              onChange: (e) => setFilters({...filters, mood: e.target.value}),
              className: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-purple-500"
            },
              React.createElement('option', { value: "any" }, "Any"),
              React.createElement('option', { value: "light-hearted" }, "Light-hearted"),
              React.createElement('option', { value: "emotional" }, "Emotional"),
              React.createElement('option', { value: "intense" }, "Intense"),
              React.createElement('option', { value: "adventurous" }, "Adventurous"),
              React.createElement('option', { value: "romantic" }, "Romantic"),
              React.createElement('option', { value: "dramatic" }, "Dramatic")
            )
          ),
          React.createElement('div', null,
            React.createElement('label', { className: "block text-xs font-semibold text-gray-600 mb-1" }, "Language"),
            React.createElement('select', {
              value: filters.language,
              onChange: (e) => setFilters({...filters, language: e.target.value}),
              className: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-purple-500"
            },
              React.createElement('option', { value: "any" }, "Any"),
              React.createElement('option', { value: "english" }, "English"),
              React.createElement('option', { value: "hindi" }, "Hindi"),
              React.createElement('option', { value: "telugu" }, "Telugu")
            )
          ),
          React.createElement('div', null,
            React.createElement('label', { className: "block text-xs font-semibold text-gray-600 mb-1" }, "Duration"),
            React.createElement('select', {
              value: filters.duration,
              onChange: (e) => setFilters({...filters, duration: e.target.value}),
              className: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-purple-500"
            },
              React.createElement('option', { value: "any" }, "Any"),
              React.createElement('option', { value: "short" }, "Short (<110 min)"),
              React.createElement('option', { value: "standard" }, "Standard (110-150 min)"),
              React.createElement('option', { value: "long" }, "Long (>150 min)")
            )
          ),
          React.createElement('div', null,
            React.createElement('label', { className: "block text-xs font-semibold text-gray-600 mb-1" }, "Popularity"),
            React.createElement('select', {
              value: filters.popularity,
              onChange: (e) => setFilters({...filters, popularity: e.target.value}),
              className: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-purple-500"
            },
              React.createElement('option', { value: "any" }, "Any"),
              React.createElement('option', { value: "blockbusters" }, "Blockbusters"),
              React.createElement('option', { value: "underrated" }, "Underrated Gems"),
              React.createElement('option', { value: "critic" }, "Critic Favourites")
            )
          ),
          React.createElement('div', null,
            React.createElement('label', { className: "block text-xs font-semibold text-gray-600 mb-1" }, "Type"),
            React.createElement('select', {
              value: filters.type,
              onChange: (e) => setFilters({...filters, type: e.target.value}),
              className: "w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:border-purple-500"
            },
              React.createElement('option', { value: "regular" }, "Regular Picks"),
              React.createElement('option', { value: "experimental" }, "Experimental"),
              React.createElement('option', { value: "hidden" }, "Hidden Gems")
            )
          )
        ),

        React.createElement('div', { className: "flex gap-3" },
          React.createElement('button', {
            onClick: analyzeMovies,
            disabled: loading,
            className: "flex-1 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-3 px-6 rounded-lg hover:from-purple-700 hover:to-pink-700 transition disabled:opacity-50 flex items-center justify-center gap-2"
          },
            loading ? 
              React.createElement(React.Fragment, null,
                React.createElement('div', { className: "animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" }),
                "Analyzing..."
              ) :
              React.createElement(React.Fragment, null,
                React.createElement(Sparkles, { size: 20 }),
                "Find Perfect Movies"
              )
          ),
          React.createElement('button', {
            onClick: resetForm,
            className: "px-6 py-3 border-2 border-gray-300 rounded-lg hover:bg-gray-50 transition flex items-center gap-2"
          },
            React.createElement(X, { size: 20 }),
            "Reset"
          )
        )
      ),

      recommendations && React.createElement('div', { className: "bg-white/95 backdrop-blur rounded-2xl shadow-2xl p-8" },
        React.createElement('h2', { className: "text-2xl font-bold text-purple-900 mb-6 flex items-center gap-2" },
          React.createElement(Heart, { className: "text-pink-500" }),
          "Your Personalized Recommendations"
        ),

        React.createElement('div', { className: "space-y-4 mb-8" },
          React.createElement('div', { className: "bg-blue-50 p-4 rounded-lg" },
            React.createElement('h3', { className: "font-semibold text-blue-900 mb-2" }, "Person A's Taste Profile"),
            React.createElement('p', { className: "text-gray-700 text-sm" }, recommendations.personAProfile)
          ),
          React.createElement('div', { className: "bg-pink-50 p-4 rounded-lg" },
            React.createElement('h3', { className: "font-semibold text-pink-900 mb-2" }, "Person B's Taste Profile"),
            React.createElement('p', { className: "text-gray-700 text-sm" }, recommendations.personBProfile)
          ),
          React.createElement('div', { className: "bg-purple-50 p-4 rounded-lg" },
            React.createElement('h3', { className: "font-semibold text-purple-900 mb-2" }, "Common Ground"),
            React.createElement('p', { className: "text-gray-700 text-sm" }, recommendations.overlap)
          )
        ),

        React.createElement('div', { className: "space-y-4" },
          recommendations.recommendations.map((rec, index) =>
            React.createElement('div', { 
              key: index, 
              className: "border-2 border-purple-200 rounded-xl p-5 hover:border-purple-400 transition bg-gradient-to-r from-purple-50/50 to-pink-50/50" 
            },
              React.createElement('div', { className: "flex justify-between items-start mb-3" },
                React.createElement('h3', { className: "text-xl font-bold text-gray-900" }, rec.title),
                React.createElement('div', { className: "flex items-center gap-2 bg-purple-600 text-white px-3 py-1 rounded-full text-sm font-semibold" },
                  React.createElement(Heart, { size: 16 }),
                  rec.compatibilityScore, '%'
                )
              ),
              React.createElement('p', { className: "text-gray-700 mb-3" }, rec.explanation),
              rec.platform && React.createElement('div', { className: "flex items-center gap-2 text-sm" },
                React.createElement(Search, { size: 16, className: "text-purple-600" }),
                React.createElement('span', { className: "text-purple-700 font-medium" }, rec.platform)
              )
            )
          )
        )
      )
    )
  );
};

// Load Lucide icons
const script = document.createElement('script');
script.src = 'https://unpkg.com/lucide@latest/dist/umd/lucide.min.js';
script.onload = () => {
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(React.createElement(CoupleMovieRecommender));
};
document.head.appendChild(script);