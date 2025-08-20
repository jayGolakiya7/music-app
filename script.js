// Music Player Class
class MusicPlayer {
    constructor() {
        this.audio = document.getElementById('audioPlayer');
        this.playlist = [];
        this.currentIndex = 0;
        this.isPlaying = false;
        this.isShuffled = false;
        this.repeatMode = 'none'; // none, one, all
        
        this.initializeElements();
        this.bindEvents();
        this.loadPlaylist();
        this.setupPWA();
        this.addSampleSongs();
    }

    initializeElements() {
        // Player controls
        this.playBtn = document.getElementById('playBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.volumeSlider = document.getElementById('volumeSlider');
        
        // Progress elements
        this.progress = document.getElementById('progress');
        this.progressBar = document.querySelector('.progress-bar');
        this.currentTimeEl = document.getElementById('currentTime');
        this.totalTimeEl = document.getElementById('totalTime');
        
        // Song info elements
        this.songTitle = document.getElementById('songTitle');
        this.artist = document.getElementById('artist');
        this.albumArt = document.getElementById('albumArt');
        
        // Playlist elements
        this.playlistContainer = document.getElementById('playlist');
        this.addSongBtn = document.getElementById('addSongBtn');
        
        // Modal elements
        this.modal = document.getElementById('addSongModal');
        this.addSongForm = document.getElementById('addSongForm');
        this.closeModal = document.getElementById('closeModal');
        this.cancelAdd = document.getElementById('cancelAdd');
    }

    bindEvents() {
        // Player controls
        this.playBtn.addEventListener('click', () => this.togglePlay());
        this.prevBtn.addEventListener('click', () => this.previous());
        this.nextBtn.addEventListener('click', () => this.next());
        this.volumeSlider.addEventListener('input', (e) => this.setVolume(e.target.value));
        
        // Progress bar
        this.progressBar.addEventListener('click', (e) => this.seek(e));
        this.audio.addEventListener('timeupdate', () => this.updateProgress());
        this.audio.addEventListener('ended', () => this.handleSongEnd());
        this.audio.addEventListener('loadedmetadata', () => this.updateTotalTime());
        
        // Modal events
        this.addSongBtn.addEventListener('click', () => this.openModal());
        this.closeModal.addEventListener('click', () => this.closeModalHandler());
        this.cancelAdd.addEventListener('click', () => this.closeModalHandler());
        this.addSongForm.addEventListener('submit', (e) => this.addSong(e));
        
        // Click outside modal to close
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.closeModalHandler();
            }
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => this.handleKeyboard(e));
        
        // PWA install prompt
        window.addEventListener('beforeinstallprompt', (e) => this.handleInstallPrompt(e));
    }

    // Audio Controls
    togglePlay() {
        if (this.playlist.length === 0) {
            this.showNotification('Add some songs to your playlist first!');
            return;
        }

        if (this.isPlaying) {
            this.pause();
        } else {
            this.play();
        }
    }

    play() {
        if (this.playlist.length === 0) return;
        
        this.audio.play();
        this.isPlaying = true;
        this.playBtn.innerHTML = '<span class="icon">⏸</span>';
        this.playBtn.title = 'Pause';
    }

    pause() {
        this.audio.pause();
        this.isPlaying = false;
        this.playBtn.innerHTML = '<span class="icon">▶</span>';
        this.playBtn.title = 'Play';
    }

    previous() {
        if (this.playlist.length === 0) return;
        
        this.currentIndex = this.currentIndex > 0 ? this.currentIndex - 1 : this.playlist.length - 1;
        this.loadSong();
    }

    next() {
        if (this.playlist.length === 0) return;
        
        this.currentIndex = this.currentIndex < this.playlist.length - 1 ? this.currentIndex + 1 : 0;
        this.loadSong();
    }

    loadSong() {
        if (this.playlist.length === 0) return;
        
        const song = this.playlist[this.currentIndex];
        this.audio.src = song.url;
        this.songTitle.textContent = song.title;
        this.artist.textContent = song.artist;
        
        // Update album art
        if (song.albumArt) {
            this.albumArt.innerHTML = `<img src="${song.albumArt}" alt="${song.title}">`;
        } else {
            this.albumArt.innerHTML = '<div class="default-art"><span class="music-icon">🎵</span></div>';
        }
        
        // Update active playlist item
        this.updateActivePlaylistItem();
        
        // Auto play if was playing before
        if (this.isPlaying) {
            this.audio.play();
        }
    }

    setVolume(value) {
        this.audio.volume = value / 100;
    }

    seek(e) {
        const rect = this.progressBar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;
        this.audio.currentTime = percent * this.audio.duration;
    }

    updateProgress() {
        if (this.audio.duration) {
            const percent = (this.audio.currentTime / this.audio.duration) * 100;
            this.progress.style.width = percent + '%';
            this.currentTimeEl.textContent = this.formatTime(this.audio.currentTime);
        }
    }

    updateTotalTime() {
        this.totalTimeEl.textContent = this.formatTime(this.audio.duration);
    }

    handleSongEnd() {
        switch (this.repeatMode) {
            case 'one':
                this.audio.currentTime = 0;
                this.audio.play();
                break;
            case 'all':
                this.next();
                break;
            default:
                if (this.currentIndex < this.playlist.length - 1) {
                    this.next();
                } else {
                    this.pause();
                }
        }
    }

    formatTime(seconds) {
        if (isNaN(seconds)) return '0:00';
        
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    // Playlist Management
    addSong(event) {
        event.preventDefault();
        
        const songName = document.getElementById('songName').value;
        const artistName = document.getElementById('artistName').value;
        const audioFile = document.getElementById('audioFile').files[0];
        const albumArtFile = document.getElementById('albumArtFile').files[0];
        
        if (!audioFile) {
            this.showNotification('Please select an audio file!');
            return;
        }
        
        const song = {
            id: Date.now(),
            title: songName,
            artist: artistName,
            url: URL.createObjectURL(audioFile),
            albumArt: albumArtFile ? URL.createObjectURL(albumArtFile) : null,
            duration: '0:00'
        };
        
        this.playlist.push(song);
        this.savePlaylist();
        this.renderPlaylist();
        
        // Clear form and close modal
        this.addSongForm.reset();
        this.closeModalHandler();
        
        this.showNotification('Song added successfully!');
        
        // If this is the first song, load it
        if (this.playlist.length === 1) {
            this.loadSong();
        }
    }

    removeSong(id) {
        const index = this.playlist.findIndex(song => song.id === id);
        if (index !== -1) {
            // Revoke object URLs to free memory
            URL.revokeObjectURL(this.playlist[index].url);
            if (this.playlist[index].albumArt) {
                URL.revokeObjectURL(this.playlist[index].albumArt);
            }
            
            this.playlist.splice(index, 1);
            this.savePlaylist();
            this.renderPlaylist();
            
            // If we removed the current song, load the next one
            if (index === this.currentIndex && this.playlist.length > 0) {
                this.currentIndex = Math.min(index, this.playlist.length - 1);
                this.loadSong();
            } else if (index < this.currentIndex) {
                this.currentIndex--;
            }
            
            this.showNotification('Song removed from playlist!');
        }
    }

    renderPlaylist() {
        this.playlistContainer.innerHTML = '';
        
        this.playlist.forEach((song, index) => {
            const item = document.createElement('div');
            item.className = 'playlist-item';
            if (index === this.currentIndex) {
                item.classList.add('active');
            }
            
            item.innerHTML = `
                <div class="playlist-item-info">
                    <div class="playlist-item-title">${song.title}</div>
                    <div class="playlist-item-artist">${song.artist}</div>
                </div>
                <div class="playlist-item-duration">${song.duration}</div>
                <button class="delete-btn" onclick="player.removeSong(${song.id})">Delete</button>
            `;
            
            item.addEventListener('click', (e) => {
                if (!e.target.classList.contains('delete-btn')) {
                    this.currentIndex = index;
                    this.loadSong();
                    if (this.isPlaying) {
                        this.audio.play();
                    }
                }
            });
            
            this.playlistContainer.appendChild(item);
        });
    }

    updateActivePlaylistItem() {
        const items = this.playlistContainer.querySelectorAll('.playlist-item');
        items.forEach((item, index) => {
            item.classList.toggle('active', index === this.currentIndex);
        });
    }

    // Local Storage
    savePlaylist() {
        const playlistData = this.playlist.map(song => ({
            id: song.id,
            title: song.title,
            artist: song.artist,
            url: song.url,
            albumArt: song.albumArt,
            duration: song.duration
        }));
        localStorage.setItem('musicPlayerPlaylist', JSON.stringify(playlistData));
    }

    loadPlaylist() {
        const saved = localStorage.getItem('musicPlayerPlaylist');
        if (saved) {
            try {
                this.playlist = JSON.parse(saved);
                this.renderPlaylist();
            } catch (error) {
                console.error('Error loading playlist:', error);
                this.playlist = [];
            }
        }
    }

    // Modal Management
    openModal() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    closeModalHandler() {
        this.modal.classList.remove('active');
        document.body.style.overflow = 'auto';
        this.addSongForm.reset();
    }

    // Keyboard Shortcuts
    handleKeyboard(e) {
        switch (e.code) {
            case 'Space':
                e.preventDefault();
                this.togglePlay();
                break;
            case 'ArrowLeft':
                e.preventDefault();
                this.previous();
                break;
            case 'ArrowRight':
                e.preventDefault();
                this.next();
                break;
            case 'KeyM':
                e.preventDefault();
                this.toggleMute();
                break;
        }
    }

    toggleMute() {
        this.audio.muted = !this.audio.muted;
        this.volumeSlider.value = this.audio.muted ? 0 : this.audio.volume * 100;
    }

    // PWA Support
    setupPWA() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js')
                .then(registration => {
                    console.log('SW registered: ', registration);
                })
                .catch(registrationError => {
                    console.log('SW registration failed: ', registrationError);
                });
        }
    }

    handleInstallPrompt(e) {
        e.preventDefault();
        this.deferredPrompt = e;
        
        // Show install prompt
        const installPrompt = document.createElement('div');
        installPrompt.className = 'install-prompt';
        installPrompt.innerHTML = `
            Install M-Player for a better experience
            <button onclick="player.installPWA()">Install</button>
            <button onclick="this.parentElement.remove()">Not now</button>
        `;
        document.body.appendChild(installPrompt);
        
        setTimeout(() => {
            installPrompt.classList.add('show');
        }, 1000);
    }

    async installPWA() {
        if (this.deferredPrompt) {
            this.deferredPrompt.prompt();
            const { outcome } = await this.deferredPrompt.userChoice;
            console.log(`User response to the install prompt: ${outcome}`);
            this.deferredPrompt = null;
            
            // Remove install prompt
            const prompt = document.querySelector('.install-prompt');
            if (prompt) prompt.remove();
        }
    }

    // Sample Songs (for demo purposes)
    addSampleSongs() {
        if (this.playlist.length === 0) {
            // Add some sample songs with placeholder URLs
            const sampleSongs = [
                {
                    id: 1,
                    title: "Sample Song 1",
                    artist: "Sample Artist",
                    url: "#", // Placeholder
                    albumArt: null,
                    duration: "3:45"
                },
                {
                    id: 2,
                    title: "Sample Song 2", 
                    artist: "Sample Artist",
                    url: "#", // Placeholder
                    albumArt: null,
                    duration: "4:20"
                }
            ];
            
            this.playlist = sampleSongs;
            this.renderPlaylist();
        }
    }

    // Utility Functions
    showNotification(message) {
        // Create a simple notification
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background: linear-gradient(45deg, #667eea, #764ba2);
            color: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            z-index: 1002;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;
        notification.textContent = message;
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 3000);
    }
}

// Initialize the music player when the page loads
let player;
document.addEventListener('DOMContentLoaded', () => {
    player = new MusicPlayer();
});

// Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}
