# Quick Setup Guide for Lời Chúc Tết App

## 🚀 Quick Start (3 steps!)

### Step 1: Install Dependencies

Open two terminal windows:

**Terminal 1 - Backend:**

```powershell
cd server
npm install
```

**Terminal 2 - Frontend:**

```powershell
cd client
npm install
```

### Step 2: Start the Servers

**Terminal 1 - Backend (port 3000):**

```powershell
cd server
npm start
```

You should see: `🌸 Tet Blessings Server running on port 3000`

**Terminal 2 - Frontend (port 5173):**

```powershell
cd client
npm run dev
```

You should see: `Local: http://localhost:5173/`

### Step 3: Open the App

Open your browser and go to: **http://localhost:5173**

## 📱 Testing Features

### Desktop Testing

1. Click on the peach blossom tree to get a greeting
2. Click "Lưu Lại" (Save) to save greetings to your collection
3. Click "📚 Bộ Sưu Tập" to view saved greetings
4. Use region selector to filter greetings by region
5. Click "📤 Chia Sẻ" to share (copies to clipboard on desktop)

### Mobile Testing

1. Get your local IP: Run `ipconfig` in PowerShell
2. Look for "IPv4 Address" (e.g., 192.168.1.100)
3. Update frontend `.env` file:
   ```
   VITE_API_URL=http://YOUR_IP:3000
   ```
4. Restart frontend server
5. Open `http://YOUR_IP:5173` on your phone
6. **Shake your phone** to get a greeting! 📱

## 🎨 What You'll See

- Beautiful peach blossom tree with pink flowers
- Red and gold Vietnamese color scheme
- Animated falling petals when you tap/shake
- Traditional calligraphy (Chữ Nôm) on greeting cards
- Smooth animations throughout
- Daily greeting at the top
- Collection album for saved greetings

## 🛠️ Troubleshooting

### Backend won't start

```powershell
# Make sure you're in the server directory
cd server
# Check if port 3000 is available
netstat -ano | findstr :3000
```

### Frontend shows errors

```powershell
# Clear cache and reinstall
cd client
rm -r node_modules
rm package-lock.json
npm install
```

### Can't connect to backend

1. Check if backend is running (Terminal 1)
2. Verify URL in `client/.env` is correct
3. Check browser console for errors (F12)

### Shake detection not working

- Shake detection only works on mobile devices with accelerometer
- On desktop, just click the tree instead
- Make sure you're accessing via HTTPS or localhost on mobile

## 🎯 Next Steps

### Add More Greetings

Edit `server/data/greetings.json` to add your own traditional greetings!

### Customize Colors

Edit `client/tailwind.config.js` to change the color scheme.

### Deploy to Production

- Frontend: Deploy to Vercel/Netlify (free)
- Backend: Deploy to Railway/Heroku (free tier available)

## 📞 Need Help?

Common issues and solutions:

| Issue                 | Solution                              |
| --------------------- | ------------------------------------- |
| Port already in use   | Change PORT in `server/.env`          |
| Greetings not loading | Check backend is running on port 3000 |
| Animations not smooth | Try Chrome/Firefox (best performance) |
| Can't save greetings  | Check browser localStorage is enabled |

---

**Happy coding! Chúc mừng năm mới! 🌸**
