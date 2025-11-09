// --- 1. Get DOM Elements ---
const themeToggleBtn = document.getElementById('theme-toggle');
const body = document.body;

// --- 2. Function to apply the theme ---
function applyTheme(theme) {
    body.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
}

// --- 3. Function to toggle the theme ---
function toggleTheme() {
    // Get the current theme from the data-attribute.
    const currentTheme = body.getAttribute('data-theme');
    
    // Determine the new theme.
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    // Apply the new theme.
    applyTheme(newTheme);
}

// --- 4. Event Listener for the button ---
themeToggleBtn.addEventListener('click', toggleTheme);

// --- 5. Initial Theme Check (on page load) ---
// This self-invoking function runs immediately.
(() => {
    // Check for a saved theme in localStorage.
    const savedTheme = localStorage.getItem('theme');
    
    // Check for the user's OS preference.
    const userPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;

    if (savedTheme) {
        // If there's a saved theme, apply it.
        applyTheme(savedTheme);
    } else if (userPrefersDark) {
        // If no saved theme, but OS preference is dark, apply dark mode.
        applyTheme('dark');
    } else {
        // Otherwise, default to light mode.
        applyTheme('light');
    }
})();