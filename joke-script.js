// ==================== GLOBAL VARIABLES ====================
let currentJoke = null;
let jokeHistory = [];
let jokeCount = 0;
let selectedCategory = 'general';

// API Configuration
const API_ENDPOINTS = {
    random: 'https://official-joke-api.appspot.com/random_joke',
    programming: 'https://official-joke-api.appspot.com/jokes/programming/random',
    knockKnock: 'https://official-joke-api.appspot.com/jokes/knock-knock/random',
    general: 'https://api.api-ninjas.com/v1/jokes?limit=1'
};

// Load data from localStorage on page load
document.addEventListener('DOMContentLoaded', () => {
    loadFromLocalStorage();
    updateStats();
});

// ==================== FETCH RANDOM JOKE ====================
async function getRandomJoke() {
    const getJokeBtn = document.getElementById('getJokeBtn');
    const loadingSpinner = document.getElementById('loadingSpinner');
    const apiStatus = document.getElementById('apiStatus');

    try {
        // Show loading spinner
        loadingSpinner.style.display = 'flex';
        getJokeBtn.disabled = true;
        apiStatus.style.display = 'none';

        let joke = null;
        let apiUsed = '';

        // Fetch from appropriate API based on selected category
        switch (selectedCategory) {
            case 'programming':
                joke = await fetchFromAPI(API_ENDPOINTS.programming, 'programming');
                apiUsed = 'Official Joke API - Programming';
                break;
            case 'knock-knock':
                joke = await fetchFromAPI(API_ENDPOINTS.knockKnock, 'knock-knock');
                apiUsed = 'Official Joke API - Knock-Knock';
                break;
            default:
                // Random choice between APIs for variety
                const randomChoice = Math.random();
                if (randomChoice < 0.6) {
                    joke = await fetchFromAPI(API_ENDPOINTS.random, 'random');
                    apiUsed = 'Official Joke API - Random';
                } else {
                    joke = await fetchFromGeneralJokes();
                    apiUsed = 'API Ninjas - General';
                }
        }

        if (joke) {
            currentJoke = joke;
            displayJoke(joke);
            addToHistory(joke);
            jokeCount++;
            updateStats();
            showStatus('Joke loaded successfully!', 'success');
            enableShareAndCopy();
        } else {
            showStatus('Failed to load joke. Please try again!', 'error');
        }

    } catch (error) {
        console.error('Error fetching joke:', error);
        showStatus('Error: ' + error.message, 'error');
    } finally {
        loadingSpinner.style.display = 'none';
        getJokeBtn.disabled = false;
    }
}

// ==================== FETCH FROM API ====================
async function fetchFromAPI(url, category) {
    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        let data = await response.json();

        // Handle different API response formats
        if (Array.isArray(data)) {
            data = data[0];
        }

        // Normalize joke format
        const joke = {
            setup: data.setup || data.question || '',
            punchline: data.punchline || data.answer || data.delivery || '',
            category: category || data.category || 'general',
            type: data.type || 'single',
            id: data.id || Date.now()
        };

        return joke;
    } catch (error) {
        console.error('Error fetching from API:', error);
        return null;
    }
}

// ==================== FETCH GENERAL JOKES ====================
async function fetchFromGeneralJokes() {
    try {
        // Using a free alternative since API Ninjas requires API key
        const response = await fetch('https://jokeapi.dev/random');

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();

        const joke = {
            setup: data.setup || data.joke || '',
            punchline: data.delivery || data.joke?.split('Why?')[1]?.trim() || '',
            category: data.category || 'general',
            type: data.type || 'twopart',
            id: data.id || Date.now()
        };

        return joke;
    } catch (error) {
        console.error('Error fetching general joke:', error);
        // Fallback: return a hardcoded joke if API fails
        return getFallbackJoke();
    }
}

// ==================== FALLBACK JOKES ====================
function getFallbackJoke() {
    const fallbackJokes = [
        {
            setup: "Why don't scientists trust atoms?",
            punchline: "Because they make up everything!",
            category: "general",
            type: "twopart",
            id: Date.now()
        },
        {
            setup: "What do you call a fake noodle?",
            punchline: "An impasta!",
            category: "general",
            type: "twopart",
            id: Date.now()
        },
        {
            setup: "Why did the scarecrow win an award?",
            punchline: "Because he was outstanding in his field!",
            category: "general",
            type: "twopart",
            id: Date.now()
        },
        {
            setup: "What did the ocean say to the beach?",
            punchline: "Nothing, it just waved!",
            category: "general",
            type: "twopart",
            id: Date.now()
        },
        {
            setup: "Why don't eggs tell jokes?",
            punchline: "They'd crack each other up!",
            category: "general",
            type: "twopart",
            id: Date.now()
        }
    ];

    return fallbackJokes[Math.floor(Math.random() * fallbackJokes.length)];
}

// ==================== DISPLAY JOKE ====================
function displayJoke(joke) {
    const jokeDisplay = document.getElementById('jokeDisplay');
    const jokeCategory = document.getElementById('jokeCategory');
    const categoryText = document.getElementById('categoryText');

    let jokeHTML = '';

    if (joke.setup && joke.punchline) {
        // Two-part joke
        jokeHTML = `
            <div class="joke-text">
                <div class="joke-setup">${escapeHtml(joke.setup)}</div>
                <div class="joke-punchline">${escapeHtml(joke.punchline)}</div>
            </div>
        `;
    } else if (joke.setup) {
        // Single joke
        jokeHTML = `
            <div class="joke-text">
                ${escapeHtml(joke.setup)}
            </div>
        `;
    } else if (joke.punchline) {
        jokeHTML = `
            <div class="joke-text">
                ${escapeHtml(joke.punchline)}
            </div>
        `;
    }

    jokeDisplay.innerHTML = jokeHTML;

    // Display category
    if (joke.category) {
        categoryText.textContent = formatCategory(joke.category);
        jokeCategory.style.display = 'inline-block';
    }
}

// ==================== FORMAT CATEGORY ====================
function formatCategory(category) {
    const categoryMap = {
        'programming': '💻 Programming',
        'knock-knock': '🚪 Knock-Knock',
        'general': '😄 General',
        'random': '🎲 Random'
    };
    return categoryMap[category] || '😄 ' + category.charAt(0).toUpperCase() + category.slice(1);
}

// ==================== FILTER BY CATEGORY ====================
function filterByCategory(category) {
    selectedCategory = category;

    // Update active button
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Reset and get new joke
    currentJoke = null;
    document.getElementById('jokeDisplay').innerHTML = `
        <div class="joke-placeholder">
            <i class="fas fa-dice"></i>
            <p>Click "Get a Joke" to load a joke from the ${formatCategory(category)} category!</p>
        </div>
    `;
    document.getElementById('jokeCategory').style.display = 'none';
    getJokeBtn.disabled = false;
}

// ==================== SHARE JOKE ====================
function shareJoke() {
    if (!currentJoke) return;

    const jokeText = currentJoke.setup + ' ' + currentJoke.punchline;
    const shareUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(jokeText + ' 😂')}`;

    if (navigator.share) {
        navigator.share({
            title: 'Check out this joke!',
            text: jokeText
        }).catch(err => console.log('Error sharing:', err));
    } else {
        window.open(shareUrl, '_blank');
    }

    showToast('Joke shared!');
}

// ==================== COPY JOKE ====================
function copyJoke() {
    if (!currentJoke) return;

    const jokeText = currentJoke.setup + '\n' + currentJoke.punchline;

    navigator.clipboard.writeText(jokeText).then(() => {
        showToast('Joke copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
        showToast('Failed to copy joke');
    });
}

// ==================== ADD TO HISTORY ====================
function addToHistory(joke) {
    const historyItem = {
        setup: joke.setup,
        punchline: joke.punchline,
        category: joke.category,
        timestamp: new Date()
    };

    jokeHistory.unshift(historyItem);

    // Keep only last 20 jokes
    if (jokeHistory.length > 20) {
        jokeHistory.pop();
    }

    updateHistoryDisplay();
    saveToLocalStorage();
}

// ==================== UPDATE HISTORY DISPLAY ====================
function updateHistoryDisplay() {
    const historyList = document.getElementById('historyList');
    const clearHistoryBtn = document.getElementById('clearHistoryBtn');

    if (jokeHistory.length === 0) {
        historyList.innerHTML = '<p class="empty-history">No jokes yet. Generate some jokes!</p>';
        clearHistoryBtn.style.display = 'none';
        return;
    }

    clearHistoryBtn.style.display = 'block';

    let historyHTML = '';
    jokeHistory.forEach((joke, index) => {
        const time = formatTime(joke.timestamp);
        const jokePreview = (joke.setup + ' ' + joke.punchline).substring(0, 50) + '...';

        historyHTML += `
            <div class="history-item">
                <div class="history-item-text">
                    <p>${escapeHtml(jokePreview)}</p>
                </div>
                <div class="history-item-time">${time}</div>
            </div>
        `;
    });

    historyList.innerHTML = historyHTML;
}

// ==================== CLEAR HISTORY ====================
function clearHistory() {
    if (confirm('Are you sure you want to clear your joke history?')) {
        jokeHistory = [];
        jokeCount = 0;
        updateHistoryDisplay();
        updateStats();
        saveToLocalStorage();
        showToast('History cleared!');
    }
}

// ==================== UPDATE STATISTICS ====================
function updateStats() {
    document.getElementById('jokeCount').textContent = jokeCount;
    document.getElementById('historyCount').textContent = jokeHistory.length;
}

// ==================== ENABLE SHARE AND COPY ====================
function enableShareAndCopy() {
    document.getElementById('shareBtn').disabled = false;
    document.getElementById('copyBtn').disabled = false;
}

// ==================== SHOW STATUS MESSAGE ====================
function showStatus(message, type = 'info') {
    const apiStatus = document.getElementById('apiStatus');
    const statusMessage = document.getElementById('statusMessage');

    statusMessage.textContent = message;
    apiStatus.className = 'api-status ' + type;
    apiStatus.style.display = 'block';

    setTimeout(() => {
        apiStatus.style.display = 'none';
    }, 5000);
}

// ==================== SHOW TOAST NOTIFICATION ====================
function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ==================== FORMAT TIME ====================
function formatTime(date) {
    const now = new Date();
    const diff = now - date;
    const seconds = Math.floor(diff / 1000);
    const minutes = Math.floor(seconds / 60);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (seconds < 60) return 'just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return date.toLocaleDateString();
}

// ==================== ESCAPE HTML ====================
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ==================== LOCAL STORAGE ====================
function saveToLocalStorage() {
    localStorage.setItem('jokeHistory', JSON.stringify(jokeHistory));
    localStorage.setItem('jokeCount', jokeCount);
}

function loadFromLocalStorage() {
    const savedHistory = localStorage.getItem('jokeHistory');
    const savedCount = localStorage.getItem('jokeCount');

    if (savedHistory) {
        jokeHistory = JSON.parse(savedHistory).map(joke => ({
            ...joke,
            timestamp: new Date(joke.timestamp)
        }));
        updateHistoryDisplay();
    }

    if (savedCount) {
        jokeCount = parseInt(savedCount);
    }
}

// ==================== KEYBOARD SHORTCUTS ====================
document.addEventListener('keydown', (e) => {
    // Space bar: Get new joke
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        getRandomJoke();
    }

    // Ctrl/Cmd + C: Copy joke
    if ((e.ctrlKey || e.metaKey) && e.key === 'c' && currentJoke) {
        copyJoke();
    }

    // Ctrl/Cmd + S: Share joke
    if ((e.ctrlKey || e.metaKey) && e.key === 's' && currentJoke) {
        e.preventDefault();
        shareJoke();
    }
});

console.log('Joke Generator initialized successfully!');
console.log('Keyboard shortcuts: Space = Get Joke, Ctrl+C = Copy, Ctrl+S = Share');
