# 🎮 Arcade Hub V3

A modern 2D game portal featuring a curated collection of pixel-style games with a clean, organized architecture. Built with vanilla HTML, CSS, and JavaScript for optimal performance and maintainability.

## ✨ Features

- **Clean Architecture**: Properly organized folder structure with separated HTML, CSS, and JS files
- **Isolated Games**: Each game runs in its own folder, keeping source code untouched and modular
- **Modern UI**: Responsive design with cyberpunk-inspired aesthetics using the Orbitron font family
- **Featured Game System**: Dynamic game selection and preview panel
- **Local Server Ready**: Quick setup with Python or VS Code Live Server

## 📁 Project Structure

```
ArcadeHub_V3/
├── index.html              # Main portal page
├── css/
│   └── style.css          # Global styles and theming
├── js/
│   └── script.js          # Portal functionality and game management
└── games/
    ├── pixel-bounce/      # Game 1: Pixel Bounce
    ├── pixel-bros/        # Game 2: Pixel Bros
    ├── pixel-defense-v2/  # Game 3: Pixel Defense V2
    └── pixel-survivors/   # Game 4: Pixel Survivors
```

## 🎯 Games Included

| Game | Folder | Description |
|------|--------|-------------|
| **Pixel Bounce** | `pixel-bounce/` | Classic bouncing mechanics arcade game |
| **Pixel Bros** | `pixel-bros/` | Cooperative pixel-art adventure |
| **Pixel Defense V2** | `pixel-defense-v2/` | Tower defense style gameplay |
| **Pixel Survivors** | `pixel-survivors/` | Survival-based arcade experience |

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- Python 3.x (for Python server) OR VS Code with Live Server extension

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ArcadeHub_V3
   ```

2. **Run a local server**

   **Option A: Using Python**
   ```bash
   python -m http.server 8000
   ```
   Then open: `http://localhost:8000`

   **Option B: Using VS Code Live Server**
   - Install the Live Server extension
   - Right-click on `index.html` and select "Open with Live Server"

> ⚠️ **Important**: Do NOT double-click `index.html` to open it directly. This will cause CORS issues and games won't load properly. Always use a local server.

## 🎮 How to Play

1. Launch the application using one of the methods above
2. Browse the game library in the "Library" section
3. Click on any game card to view details and launch
4. Use the "Featured Game" panel to quickly access highlighted games

## 🏗️ Architecture Notes

- **Modular Design**: Game files remain completely untouched from their original distributions
- **Separate Assets**: Each game's external assets (if any) should be placed in its respective folder
- **Scalable**: Easy to add new games by creating new folders under `/games`
- **Performance**: Vanilla JavaScript ensures minimal dependencies and fast loading

## 📝 Adding New Games

To add a new game to the portal:

1. Create a new folder under `games/`
2. Add the game files (index.html, CSS, JS, assets) to the folder
3. Update the game manifest in `js/script.js` with the new game details
4. The portal will automatically include it in the library

## 🛠️ Development

### Recommended Tools
- **Code Editor**: VS Code with Live Server extension
- **Browser DevTools**: For debugging and testing
- **Terminal**: For running the Python server

### Testing
- Test games in multiple browsers for compatibility
- Verify all game assets load correctly from the local server
- Check responsive design on different screen sizes

## 📦 Browser Compatibility

- ✅ Chrome/Chromium (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)

## 📄 License

This project includes bundled games with their original licenses. Please review individual game folders for specific license information.

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs or issues
- Suggest improvements to the portal UI
- Optimize game loading and performance
- Improve documentation

## 📞 Support

If you encounter issues:
1. Ensure you're running a local server (not opening HTML directly)
2. Check your browser's console for error messages
3. Verify all game asset files are in their respective folders
4. Clear browser cache and reload

---

**Arcade Hub V3** - Bringing classic 2D gaming to the modern web 🚀
