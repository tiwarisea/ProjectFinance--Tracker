# WealthFlow Pro - Troubleshooting Guide

## Quick Fixes

### Issue: "Not able to click anywhere on this window"

**Solution:**
1. **Refresh the page** - Press `Ctrl + F5` (hard refresh) to clear cache
2. **Check browser console** - Press `F12` and look for JavaScript errors
3. **Try the test page** - Visit `http://localhost:8000/test-app.html` to verify functionality
4. **Clear browser cache** - Go to browser settings and clear all data for localhost

### Issue: PowerShell command error with `&&`

**Problem:** `The token '&&' is not a valid statement separator in this version.`

**Solutions:**
1. **Use the batch file:** Double-click `start-server.bat`
2. **Use the PowerShell script:** Right-click `start-server.ps1` and select "Run with PowerShell"
3. **Manual command:** Open PowerShell and run:
   ```powershell
   cd "C:\Users\akash\Desktop\PersonalFinanceTracker"
   python -m http.server 8000
   ```

## Common Issues and Solutions

### 1. App Not Loading
- **Check:** Browser console for JavaScript errors
- **Fix:** Ensure all files are in the correct directory
- **Test:** Visit `http://localhost:8000/test-app.html`

### 2. Click Events Not Working
- **Check:** If modals are stuck open
- **Fix:** Press `Escape` key or click outside modals
- **Test:** Try clicking different areas of the page

### 3. Charts Not Displaying
- **Check:** Internet connection (Chart.js is loaded from CDN)
- **Fix:** Refresh the page or check network tab
- **Alternative:** Charts will work offline once cached

### 4. Data Not Saving
- **Check:** Browser's local storage is enabled
- **Fix:** Clear browser data and try again
- **Test:** Add a transaction and refresh the page

### 5. Real-time Features Not Working
- **Note:** Real-time features are simulated for demo
- **Expected:** Data updates every few seconds
- **Test:** Watch the live indicators and connection status

## Browser Compatibility

### Supported Browsers:
- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Edge
- ✅ Safari

### Minimum Requirements:
- JavaScript enabled
- Local storage enabled
- Modern browser (2018+)

## Debugging Steps

### 1. Check Console for Errors
1. Press `F12` to open developer tools
2. Go to "Console" tab
3. Look for red error messages
4. Note any error details

### 2. Test Basic Functionality
1. Visit `http://localhost:8000/test-app.html`
2. Click "Test Click Functionality"
3. Click "Test App Instance"
4. Check if all tests pass

### 3. Verify File Structure
Ensure these files exist in your directory:
```
PersonalFinanceTracker/
├── index.html
├── script.js
├── styles.css
├── test-app.html
├── start-server.bat
├── start-server.ps1
└── README.md
```

### 4. Check Network Tab
1. Press `F12` → "Network" tab
2. Refresh the page
3. Look for failed requests (red entries)
4. Ensure all files load successfully

## Performance Issues

### Slow Loading:
- **Check:** File sizes (should be under 1MB total)
- **Fix:** Clear browser cache
- **Optimize:** Close other browser tabs

### Unresponsive UI:
- **Check:** CPU usage in Task Manager
- **Fix:** Restart browser
- **Optimize:** Disable browser extensions

## Getting Help

### If Issues Persist:
1. **Check the test page:** `http://localhost:8000/test-app.html`
2. **Review console errors:** Press `F12` and check console
3. **Try different browser:** Test in Chrome, Firefox, or Edge
4. **Restart server:** Stop and restart the Python server

### Error Reporting:
When reporting issues, include:
- Browser name and version
- Console error messages
- Steps to reproduce the issue
- Screenshots if helpful

## Quick Commands

### Start Server (Windows):
```batch
# Option 1: Double-click
start-server.bat

# Option 2: Command Prompt
python -m http.server 8000

# Option 3: PowerShell
.\start-server.ps1
```

### Access URLs:
- Main App: `http://localhost:8000`
- Test Page: `http://localhost:8000/test-app.html`

### Stop Server:
- Press `Ctrl + C` in the terminal
- Or close the terminal window

## Prevention Tips

1. **Always use the test page first** to verify basic functionality
2. **Keep browser console open** while testing
3. **Use hard refresh** (`Ctrl + F5`) when making changes
4. **Check file permissions** if using different directories
5. **Update browser** to latest version for best compatibility

---

**Need more help?** Check the main README.md for detailed feature documentation. 