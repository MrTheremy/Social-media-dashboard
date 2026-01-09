# Social Media Dashboard - Desktop Application

A beautiful, feature-rich desktop application for analyzing social media performance data.

## Features

- 📊 Interactive charts and visualizations
- 📈 Performance trends analysis
- 🎯 Advanced filtering options
- 💾 Save custom views
- 📅 Click-through date drill-down
- 🌓 Dark mode interface
- 💻 Native desktop application

## Installation

### Prerequisites

- Node.js (v16 or higher) - Download from [nodejs.org](https://nodejs.org/)

### Setup Steps

1. **Extract the application folder** to your desired location

2. **Install dependencies** (first time only):
   ```bash
   cd social-media-dashboard
   npm install
   ```

3. **Run the application**:
   ```bash
   npm start
   ```

## Usage

1. **Launch the app** using `npm start`
2. **Upload your CSV file** - Click the upload area and select your social media performance CSV
3. **Explore your data**:
   - View summary statistics at the top
   - Analyze trends in the Performance Trends chart
   - Click any day on the chart to see detailed posts
   - Use filters to narrow down your data
4. **Create custom views**:
   - Click "New View" to create a saved configuration
   - Select metrics for charts and columns for tables
   - Save views for quick access later
5. **Export data**:
   - Use the "Export CSV" button to download filtered data

## CSV File Requirements

Your CSV file should contain the following columns:
- Date
- Network (Instagram, Facebook, etc.)
- Post Type (Reel, Story, Post, etc.)
- Content Type (Video, Image, etc.)
- Profile
- Post (content text)
- Engagements
- Reactions
- Comments
- Shares
- Saves
- Impressions
- Reach
- Organic Reach
- Video Views
- Engagement Rate (per Reach)
- Click-Through Rate

## Building Executable

To create a standalone executable:

### Windows:
```bash
npm run build:win
```

### macOS:
```bash
npm run build:mac
```

### Linux:
```bash
npm run build:linux
```

The executable will be created in the `dist/` folder.

## Data Storage

- All saved views are stored locally in your user data folder
- Data persists between app sessions
- To reset: Simply click "Upload New CSV" button

## Keyboard Shortcuts

- `Ctrl/Cmd + R` - Reload the application
- `Ctrl/Cmd + Q` - Quit the application

## Troubleshooting

### App won't start
- Make sure Node.js is installed: `node --version`
- Try removing `node_modules` and running `npm install` again
- Check that you're in the correct directory

### CSV won't upload
- Ensure the CSV file has the required columns
- Check that the file isn't corrupted
- Try with a smaller test CSV first

### Charts not displaying
- Refresh the app (Ctrl/Cmd + R)
- Make sure you've selected metrics in your view

## Support

For issues or questions, please check:
- Node.js version: `node --version` (should be v16+)
- Electron version: Check package.json

## License

MIT License - Feel free to modify and distribute

## Credits

Built with:
- Electron - Desktop framework
- React - UI library
- Recharts - Chart library
- PapaParse - CSV parser
