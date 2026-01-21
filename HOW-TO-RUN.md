# How to Run the Georgian Alphabet App Locally

This guide will help you run the app on your computer. No coding experience needed!

---

## Step 1: Download the Project

1. Go to https://github.com/ArildWaldan/Georgian-Alphabet
2. Click the green **"Code"** button
3. Click **"Download ZIP"**
4. Find the downloaded file (usually in your Downloads folder)
5. Double-click to unzip it

---

## Step 2: Open Terminal

### On Mac:
- Press `Cmd + Space` to open Spotlight
- Type **Terminal** and press Enter

### On Windows:
- Press `Windows + R`
- Type **cmd** and press Enter

---

## Step 3: Navigate to the Project Folder

In Terminal, type the following and press Enter:

```
cd Downloads/Georgian-Alphabet-main
```

(If you unzipped it somewhere else, replace the path with the correct location)

---

## Step 4: Start the Local Server

### If you have Python installed (most Macs have it):

Type this command and press Enter:

```
python3 -m http.server 8000
```

You should see a message like: `Serving HTTP on :: port 8000`

### If Python doesn't work:

**Option A - Install Python:**
- Go to https://www.python.org/downloads/
- Download and install Python
- Restart Terminal and try the command again

**Option B - Use Node.js (if installed):**
```
npx serve
```

---

## Step 5: Open the App in Your Browser

1. Open your web browser (Chrome, Safari, Firefox, etc.)
2. Go to: **http://localhost:8000**
3. The Georgian Alphabet app should now be running!

---

## Step 6: Stop the Server (When Done)

Go back to Terminal and press `Ctrl + C` to stop the server.

---

## Troubleshooting

**"Command not found" error:**
- Make sure Python is installed (see Step 4)

**"Address already in use" error:**
- Try a different port: `python3 -m http.server 8080`
- Then visit: http://localhost:8080

**Page not loading:**
- Make sure the server is still running in Terminal
- Check you typed the address correctly

---

## Need Help?

If you have any issues, open an issue on the GitHub repository:
https://github.com/ArildWaldan/Georgian-Alphabet/issues
