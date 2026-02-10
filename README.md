# ContentKeeper Authenticator G3 Extension Manager

A comprehensive solution to disable and manage the ContentKeeper Authenticator G3 Chrome extension for specified durations.

## Features

✅ **Disable for Specific Time**: Choose 30 min, 1 hour, 4 hours, or 24 hours
✅ **Real-Time Countdown**: Live timer showing remaining disable time  
✅ **Auto Re-enable**: Extension automatically re-enables when timer expires
✅ **Force Disable**: Emergency disable button for immediate action
✅ **Persistent State**: Uses localStorage to maintain state across sessions
✅ **Chrome Extension**: Full extension integration with popup interface
✅ **Responsive Design**: Works on desktop and mobile browsers

## Installation

### As a Chrome Extension

1. Clone or download this repository
2. Open `chrome://extensions/` in your browser
3. Enable **Developer mode** (toggle in top-right)
4. Click **Load unpacked**
5. Select the directory containing the extension files
6. The extension will now appear in your toolbar

### As a Web Page

1. Simply open `index.html` in your browser
2. Save to your computer for offline access
3. Or upload to any web hosting service

## Usage

### Via Chrome Extension Popup
- Click the extension icon in your toolbar
- Select "Quick Disable" for instant 30-minute disable
- Or click "Open Full Manager" for more options

### Via Web Interface
- Open `index.html` in your browser
- Select desired disable duration
- Click "Disable Extension"
- Watch the countdown timer
- Extension automatically re-enables when time expires

## Files

- `index.html` - Main web interface
- `style.css` - Styling
- `script.js` - Main functionality
- `manifest.json` - Chrome extension manifest
- `background.js` - Extension background service worker
- `popup.html` - Extension popup interface
- `popup.js` - Popup functionality
- `README.md` - This file

## How It Works

1. **Local Storage**: Uses browser localStorage to track disabled state
2. **Countdown Timer**: JavaScript countdown shows remaining time
3. **Auto-Enable**: setTimeout triggers automatic re-enable
4. **State Persistence**: State persists across browser restarts
5. **Multi-Tab Support**: Changes sync across all open tabs

## Technical Details

- **Storage Key**: `contentkeeper_disabled_until` (timestamp)
- **Status Key**: `contentkeeper_disabled` (boolean)
- **Check Interval**: 5 seconds
- **Browser Compatibility**: Chrome, Edge, Brave, and other Chromium-based browsers

## Troubleshooting

**Issue**: Extension doesn't disable
**Solution**: Clear browser cache and reload the page

**Issue**: Timer resets
**Solution**: Don't clear browser local storage data while disabled

**Issue**: Can't load as extension
**Solution**: Make sure Developer mode is enabled in chrome://extensions/

## License

MIT License - Feel free to modify and distribute

## Support

For issues or questions, check browser console (F12 > Console) for error messages.