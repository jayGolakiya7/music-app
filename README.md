# 🎵 M-Player - Modern Music Player

A beautiful, responsive, and feature-rich music player web application that can be installed as a Progressive Web App (PWA).

![M-Player Screenshot](https://via.placeholder.com/800x400/667eea/ffffff?text=M-Player+Music+Player)

## ✨ Features

- 🎵 **Modern UI/UX** - Beautiful gradient design with smooth animations
- 📱 **Responsive Design** - Works perfectly on desktop, tablet, and mobile
- 🎧 **Full Audio Controls** - Play, pause, next, previous, volume control
- 📋 **Playlist Management** - Add, remove, and organize your music
- 🖼️ **Album Art Support** - Display custom album artwork for each song
- ⏯️ **Progress Bar** - Click to seek through songs
- ⌨️ **Keyboard Shortcuts** - Space (play/pause), Arrow keys (next/prev), M (mute)
- 💾 **Local Storage** - Your playlist persists between sessions
- 📱 **PWA Ready** - Install as a native app on your device
- 🔄 **Offline Support** - Works without internet connection
- 🎨 **Custom Styling** - Modern glassmorphism design

## 🚀 Quick Start

### Option 1: GitHub Pages (Recommended)

1. **Fork this repository** or create a new one
2. **Upload all files** to your repository:
   - `index.html`
   - `style.css`
   - `script.js`
   - `manifest.json`
   - `sw.js`
   - `README.md`
3. **Enable GitHub Pages**:
   - Go to Settings → Pages
   - Select "main" branch
   - Choose "/ (root)" folder
   - Click Save
4. **Access your app** at `https://your-username.github.io/repository-name/`

### Option 2: Local Development

1. **Clone or download** the files
2. **Open `index.html`** in your browser
3. **Start adding music** using the "Add Song" button

## 📁 File Structure

```
m-player/
├── index.html          # Main HTML file
├── style.css           # CSS styles and responsive design
├── script.js           # JavaScript functionality
├── manifest.json       # PWA manifest
├── sw.js              # Service worker for offline support
└── README.md          # This file
```

## 🎮 How to Use

### Adding Music
1. Click the **"+ Add Song"** button
2. Fill in the song details:
   - Song Name
   - Artist Name
   - Audio File (MP3, WAV, etc.)
   - Album Art (optional)
3. Click **"Add Song"**

### Playing Music
- **Play/Pause**: Click the play button or press Space
- **Next/Previous**: Use the arrow buttons or keyboard arrows
- **Volume**: Use the volume slider
- **Seek**: Click anywhere on the progress bar
- **Mute**: Press 'M' key

### Playlist Management
- **Select Song**: Click any song in the playlist
- **Delete Song**: Click the "Delete" button next to any song
- **Current Song**: Highlighted in the playlist

## 🛠️ Technical Details

### Technologies Used
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with gradients and animations
- **JavaScript (ES6+)** - Object-oriented programming
- **Web Audio API** - Audio playback and controls
- **Local Storage API** - Data persistence
- **Service Workers** - Offline functionality
- **PWA Standards** - Installable web app

### Browser Support
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (limited support)

### PWA Features
- **Installable** - Add to home screen
- **Offline Support** - Works without internet
- **App-like Experience** - Full-screen mode
- **Background Sync** - Service worker caching

## 🎨 Customization

### Changing Colors
Edit the CSS variables in `style.css`:

```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
    --accent-color: #f093fb;
}
```

### Adding Features
The modular JavaScript structure makes it easy to add new features:

```javascript
// Add new methods to the MusicPlayer class
class MusicPlayer {
    // ... existing code ...
    
    shuffle() {
        // Add shuffle functionality
    }
    
    repeat() {
        // Add repeat functionality
    }
}
```

## 📱 Mobile Optimization

The app is fully optimized for mobile devices:
- Touch-friendly controls
- Responsive design
- PWA installation prompt
- Optimized for portrait orientation

## 🔧 Troubleshooting

### Common Issues

**Audio not playing:**
- Check if your browser supports the audio format
- Ensure the audio file is not corrupted
- Try refreshing the page

**PWA not installing:**
- Use HTTPS (required for PWA)
- Check if your browser supports PWA
- Clear browser cache

**Playlist not saving:**
- Check if localStorage is enabled
- Clear browser data and try again
- Check browser console for errors

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Icons from Unicode emoji
- Gradient inspiration from modern design trends
- Audio API documentation from MDN Web Docs

## 📞 Support

If you have any questions or need help:
1. Check the troubleshooting section
2. Open an issue on GitHub
3. Review the browser console for errors

---

**Enjoy your music with M-Player! 🎵**

*Built with ❤️ for music lovers everywhere*
