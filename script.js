// Configuration
const UNSPLASH_ACCESS_KEY = 'YOUR_UNSPLASH_API_KEY'; // Users need to get their own from https://unsplash.com/developers
const OPENWEATHER_API_KEY = 'YOUR_OPENWEATHER_API_KEY'; // Users need to get their own from https://openweathermap.org/api

// Cache keys
const CACHE_KEYS = {
    PHOTO: 'cached_photo',
    PHOTO_TIMESTAMP: 'cached_photo_timestamp',
    WEATHER: 'cached_weather',
    WEATHER_TIMESTAMP: 'cached_weather_timestamp'
};

// Cache durations (in milliseconds)
const CACHE_DURATION = {
    PHOTO: 3600000, // 1 hour
    WEATHER: 600000  // 10 minutes
};

// Initialize the extension
function init() {
    updateTime();
    setInterval(updateTime, 1000);
    loadBackgroundImage();
    loadWeather();
}

// Update time and date
function updateTime() {
    const now = new Date();

    // Format time
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    document.getElementById('time').textContent = `${hours}:${minutes}`;

    // Format date
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', options);
    document.getElementById('date').textContent = dateString;
}

// Load background image from Unsplash
async function loadBackgroundImage() {
    try {
        // Check cache first
        const cachedPhoto = localStorage.getItem(CACHE_KEYS.PHOTO);
        const cachedTimestamp = localStorage.getItem(CACHE_KEYS.PHOTO_TIMESTAMP);

        if (cachedPhoto && cachedTimestamp) {
            const age = Date.now() - parseInt(cachedTimestamp);
            if (age < CACHE_DURATION.PHOTO) {
                applyBackground(JSON.parse(cachedPhoto));
                return;
            }
        }

        // Fetch new photo if cache is expired or doesn't exist
        let url;

        // Check if user has set their own API key
        if (UNSPLASH_ACCESS_KEY !== 'YOUR_UNSPLASH_API_KEY') {
            url = `https://api.unsplash.com/photos/random?query=train+station&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`;
        } else {
            // Fallback to Unsplash Source (no API key required, but limited features)
            // Use a predefined list of train station photos
            const fallbackUrl = 'https://source.unsplash.com/1920x1080/?train-station,railway';
            document.body.style.backgroundImage = `url('${fallbackUrl}')`;
            document.getElementById('photo-info').innerHTML =
                'Photo from <a href="https://unsplash.com/?utm_source=train_station_homepage&utm_medium=referral" target="_blank">Unsplash</a> | ' +
                '<a href="https://unsplash.com/s/photos/train-station" target="_blank">Train Stations</a>';
            return;
        }

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error('Failed to fetch image');
        }

        const data = await response.json();

        // Cache the photo data
        localStorage.setItem(CACHE_KEYS.PHOTO, JSON.stringify(data));
        localStorage.setItem(CACHE_KEYS.PHOTO_TIMESTAMP, Date.now().toString());

        applyBackground(data);

    } catch (error) {
        console.error('Error loading background:', error);
        // Use fallback gradient
        document.body.style.backgroundImage = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
        document.getElementById('photo-info').textContent = 'Unable to load background image';
    }
}

function applyBackground(photoData) {
    if (photoData.urls) {
        // Using Unsplash API data
        document.body.style.backgroundImage = `url('${photoData.urls.regular}')`;

        const photographerName = photoData.user.name;
        const photographerUrl = `${photoData.user.links.html}?utm_source=train_station_homepage&utm_medium=referral`;
        const photoUrl = `${photoData.links.html}?utm_source=train_station_homepage&utm_medium=referral`;

        document.getElementById('photo-info').innerHTML =
            `Photo by <a href="${photographerUrl}" target="_blank">${photographerName}</a> on ` +
            `<a href="https://unsplash.com/?utm_source=train_station_homepage&utm_medium=referral" target="_blank">Unsplash</a>`;
    }
}

// Load weather information
async function loadWeather() {
    try {
        // Check cache first
        const cachedWeather = localStorage.getItem(CACHE_KEYS.WEATHER);
        const cachedTimestamp = localStorage.getItem(CACHE_KEYS.WEATHER_TIMESTAMP);

        if (cachedWeather && cachedTimestamp) {
            const age = Date.now() - parseInt(cachedTimestamp);
            if (age < CACHE_DURATION.WEATHER) {
                displayWeather(JSON.parse(cachedWeather));
                return;
            }
        }

        // Get user's location
        if (!navigator.geolocation) {
            throw new Error('Geolocation is not supported');
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                await fetchWeather(latitude, longitude);
            },
            (error) => {
                console.error('Error getting location:', error);
                // Try to get weather by IP location using wttr.in (no API key needed)
                fetchWeatherFallback();
            }
        );

    } catch (error) {
        console.error('Error loading weather:', error);
        displayWeatherError();
    }
}

async function fetchWeather(lat, lon) {
    try {
        let weatherData;

        if (OPENWEATHER_API_KEY !== 'YOUR_OPENWEATHER_API_KEY') {
            // Use OpenWeatherMap API
            const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${OPENWEATHER_API_KEY}`;
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error('Failed to fetch weather');
            }

            weatherData = await response.json();

            // Transform to common format
            weatherData = {
                temp: Math.round(weatherData.main.temp),
                description: weatherData.weather[0].description,
                location: weatherData.name,
                icon: weatherData.weather[0].main
            };
        } else {
            // Use wttr.in as fallback (no API key needed)
            await fetchWeatherFallback();
            return;
        }

        // Cache the weather data
        localStorage.setItem(CACHE_KEYS.WEATHER, JSON.stringify(weatherData));
        localStorage.setItem(CACHE_KEYS.WEATHER_TIMESTAMP, Date.now().toString());

        displayWeather(weatherData);

    } catch (error) {
        console.error('Error fetching weather:', error);
        fetchWeatherFallback();
    }
}

async function fetchWeatherFallback() {
    try {
        // Using wttr.in - a free weather service that doesn't require API key
        const response = await fetch('https://wttr.in/?format=j1');

        if (!response.ok) {
            throw new Error('Failed to fetch weather from fallback');
        }

        const data = await response.json();
        const current = data.current_condition[0];
        const location = data.nearest_area[0];

        const weatherData = {
            temp: Math.round(current.temp_C),
            description: current.weatherDesc[0].value.toLowerCase(),
            location: location.areaName[0].value,
            icon: current.weatherDesc[0].value
        };

        // Cache the weather data
        localStorage.setItem(CACHE_KEYS.WEATHER, JSON.stringify(weatherData));
        localStorage.setItem(CACHE_KEYS.WEATHER_TIMESTAMP, Date.now().toString());

        displayWeather(weatherData);

    } catch (error) {
        console.error('Error fetching fallback weather:', error);
        displayWeatherError();
    }
}

function displayWeather(data) {
    document.getElementById('temperature').textContent = `${data.temp}°C`;
    document.getElementById('weather-description').textContent = data.description;
    document.getElementById('location').textContent = data.location;
    document.getElementById('weather-icon').textContent = getWeatherEmoji(data.icon);
}

function displayWeatherError() {
    document.getElementById('temperature').textContent = '--°';
    document.getElementById('weather-description').textContent = 'Weather unavailable';
    document.getElementById('location').textContent = 'Enable location access';
    document.getElementById('weather-icon').textContent = '🌍';
}

function getWeatherEmoji(condition) {
    const weatherMap = {
        'Clear': '☀️',
        'Clouds': '☁️',
        'Rain': '🌧️',
        'Drizzle': '🌦️',
        'Thunderstorm': '⛈️',
        'Snow': '❄️',
        'Mist': '🌫️',
        'Fog': '🌫️',
        'Haze': '🌫️',
        'Sunny': '☀️',
        'Partly cloudy': '⛅',
        'Cloudy': '☁️',
        'Overcast': '☁️',
        'Light rain': '🌧️',
        'Heavy rain': '🌧️'
    };

    // Try to find a matching condition
    for (const [key, emoji] of Object.entries(weatherMap)) {
        if (condition.toLowerCase().includes(key.toLowerCase())) {
            return emoji;
        }
    }

    return '🌤️'; // Default
}

// Start the extension
init();
