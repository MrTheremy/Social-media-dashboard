# Quick Start Guide

## Get Started in 3 Steps

### 1. Install Node.js
Download and install Node.js from: https://nodejs.org/
(Choose the LTS version)

### 2. Install Dependencies
Open a terminal/command prompt in the `social-media-dashboard-electron` folder and run:
```bash
npm install
```

This will download all required packages (only needed once).

### 3. Run the Application
```bash
npm start
```

The application window will open automatically!

## What to Do Next

1. **Click the upload area** to select your CSV file
2. **Explore your data** with charts and stats
3. **Create custom views** by clicking "New View"
4. **Filter your data** using the sidebar filters
5. **Click on any date** in the chart to see detailed posts

## Having Issues?

**Can't find terminal/command prompt?**
- Windows: Press Win+R, type `cmd`, press Enter
- Mac: Press Cmd+Space, type `terminal`, press Enter
- Linux: Press Ctrl+Alt+T

**Node not found?**
- Make sure you installed Node.js
- Restart your terminal after installing
- Check with: `node --version`

**App won't start?**
- Delete the `node_modules` folder
- Run `npm install` again
- Try `npm start` again

## Building an Executable

Once everything works, you can create a standalone app:

**Windows:**
```bash
npm run build:win
```

**Mac:**
```bash
npm run build:mac
```

**Linux:**
```bash
npm run build:linux
```

The executable will be in the `dist/` folder - no Node.js needed to run it!

---

Need more help? Check the full README.md file.
