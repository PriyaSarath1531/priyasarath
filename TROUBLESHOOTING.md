# Troubleshooting Guide

If you're seeing an empty page, try these steps:

## 1. Check Browser Console
Open your browser's Developer Tools (F12) and check the Console tab for any JavaScript errors.

## 2. Restart the Dev Server
Stop the current server (Ctrl+C) and restart it:
```bash
npm run dev
```

## 3. Clear Browser Cache
Clear your browser cache or try in an incognito/private window.

## 4. Verify Installation
Make sure all packages are installed:
```bash
npm install
```

## 5. Check the URL
Make sure you're accessing the correct URL shown in the terminal (usually `http://localhost:5173`)

## 6. Common Issues

### White/Empty Page
- Check browser console for errors
- Verify Node.js and npm are properly installed
- Make sure you're in the correct directory when running `npm run dev`

### Port Already in Use
If port 5173 is already in use, Vite will use a different port. Check the terminal output for the correct URL.

### Module Not Found Errors
Delete `node_modules` and `package-lock.json`, then run `npm install` again:
```bash
rm -rf node_modules package-lock.json
npm install
```

## 7. Test Basic Rendering
If nothing works, try opening the browser console and checking if there are any errors related to:
- React
- React Router
- Framer Motion
- Missing files
