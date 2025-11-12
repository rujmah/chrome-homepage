# Train Station Homepage - Chrome Extension

A beautiful, modern Chrome homepage extension featuring real-time clock, weather information, and stunning train station photography backgrounds from Unsplash.

## Features

- **Real-Time Clock**: Large, elegant time display with current date
- **Weather Information**: Current temperature, conditions, and location
- **Dynamic Backgrounds**: Random train station photos from Unsplash
- **Modern Design**: Clean, minimalist interface with smooth animations
- **Responsive Layout**: Works on all screen sizes
- **Smart Caching**: Reduces API calls with intelligent caching

## Screenshots

The extension displays:
- A large, easy-to-read clock
- Current weather with emoji icons
- Beautiful train station backgrounds that change periodically
- Photo credits with links to photographers

## Installation

### Step 1: Download the Extension

1. Clone or download this repository
2. Extract the files to a folder on your computer

### Step 2: Get API Keys (Optional but Recommended)

For the best experience, get free API keys:

#### Unsplash API (for high-quality train station photos)
1. Go to [https://unsplash.com/developers](https://unsplash.com/developers)
2. Sign up for a free account
3. Create a new application
4. Copy your "Access Key"
5. Open `script.js` and replace `YOUR_UNSPLASH_API_KEY` with your key

#### OpenWeather API (for accurate weather data)
1. Go to [https://openweathermap.org/api](https://openweathermap.org/api)
2. Sign up for a free account
3. Generate an API key
4. Open `script.js` and replace `YOUR_OPENWEATHER_API_KEY` with your key

**Note**: The extension works without API keys using fallback services, but the experience is enhanced with your own keys.

### Step 3: Load the Extension in Chrome

1. Open Chrome and go to `chrome://extensions/`
2. Enable "Developer mode" (toggle in the top-right corner)
3. Click "Load unpacked"
4. Select the folder containing the extension files
5. The extension should now be active

### Step 4: Set Permissions

When you open a new tab, Chrome may ask for:
- **Location access**: Required for weather information
- Grant the permission for the best experience

## Usage

Simply open a new tab in Chrome, and you'll see:
- The current time prominently displayed
- Weather information for your location
- A beautiful train station photo as the background

The background image changes every hour, and weather updates every 10 minutes.

## Customization

You can customize the extension by editing:

- `styles.css`: Change colors, fonts, sizes, and layout
- `script.js`: Modify cache durations, API endpoints, or add features
- `manifest.json`: Adjust permissions or metadata

### Change Background Theme

To change from train stations to another theme, edit line 60 in `script.js`:

```javascript
// Change 'train+station' to another query like 'nature', 'city', 'mountains', etc.
url = `https://api.unsplash.com/photos/random?query=train+station&orientation=landscape&client_id=${UNSPLASH_ACCESS_KEY}`;
```

## Privacy

This extension:
- Only requests location access if you grant it
- Stores cached data locally in your browser
- Does not collect or transmit any personal data
- Only makes API calls to Unsplash and weather services

## Troubleshooting

### Weather not showing
- Make sure you've granted location permission
- Check your API key if using OpenWeather
- The fallback service (wttr.in) will be used if APIs fail

### Background not loading
- Check your internet connection
- Verify your Unsplash API key if using one
- The extension falls back to a gradient background if images fail

### Extension not appearing
- Make sure Developer Mode is enabled in Chrome
- Check that all files are in the same folder
- Try reloading the extension

## Technologies Used

- HTML5, CSS3, JavaScript
- Chrome Extension Manifest V3
- Unsplash API for photos
- OpenWeather API / wttr.in for weather data
- Local Storage for caching

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Credits

- Train station photos provided by talented photographers on [Unsplash](https://unsplash.com)
- Weather data from [OpenWeather](https://openweathermap.org) and [wttr.in](https://wttr.in)
- Icons and emoji from system fonts

## Contributing

Feel free to fork this project and submit pull requests for any improvements!

## Support

If you encounter any issues or have suggestions, please open an issue on GitHub.

---

Enjoy your beautiful new homepage!
