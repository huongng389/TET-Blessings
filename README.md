# 🌸 Lời Chúc Tết - Tet Blessings App

A beautiful Vietnamese New Year (Tết) app that shares traditional blessings through an interactive peach blossom tree.

## Features

- 🌳 **Interactive Peach Blossom Tree** - Tap or shake your phone to receive blessings
- 🎴 **Beautiful Greeting Cards** - Display greetings in traditional calligraphy with meanings and origins
- 🗂️ **Collection Album** - Save and collect your favorite Tet blessings
- 🌍 **Regional Variations** - Filter greetings by Northern, Central, or Southern Vietnam
- 📅 **Daily Greeting** - Receive a special blessing each day
- 📤 **Easy Sharing** - Share blessings via social media or messaging apps
- ✨ **Smooth Animations** - Falling petals and beautiful transitions using Framer Motion
- 🎨 **Vietnamese Aesthetics** - Watercolor gradients, red & gold colors, traditional motifs

## Tech Stack

### Frontend

- **React** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling with custom Vietnamese color palette
- **Framer Motion** - Animations and transitions
- **Axios** - API requests

### Backend

- **Node.js** - Runtime
- **Express** - Server framework
- **CORS** - Cross-origin resource sharing

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Install Backend Dependencies**

```bash
cd server
npm install
```

2. **Install Frontend Dependencies**

```bash
cd client
npm install
```

### Running the App

1. **Start the Backend Server**

```bash
cd server
npm start
```

The server will run on `http://localhost:3000`

2. **Start the Frontend**

```bash
cd client
npm run dev
```

The app will run on `http://localhost:5173`

### Development Mode

For auto-reloading during development:

**Backend:**

```bash
cd server
npm run dev
```

## Project Structure

```
Vibes_code/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── components/
│   │   │   ├── PeachTree.jsx          # Interactive tree component
│   │   │   ├── GreetingCard.jsx       # Greeting display modal
│   │   │   └── GreetingCollection.jsx # Saved greetings album
│   │   ├── App.jsx         # Main app component
│   │   ├── index.css       # Global styles with Tailwind
│   │   └── main.jsx        # App entry point
│   ├── tailwind.config.js  # Tailwind custom theme
│   └── package.json
│
└── server/                 # Backend Express server
    ├── data/
    │   └── greetings.json  # Database of Tet greetings
    ├── server.js           # Express server setup
    └── package.json
```

## API Endpoints

- `GET /api/greetings/random?region=all` - Get random greeting (optional region filter)
- `GET /api/greetings` - Get all greetings
- `GET /api/greetings/region/:region` - Get greetings by region
- `GET /api/greetings/daily` - Get daily greeting
- `GET /api/health` - Health check

## Customization

### Adding More Greetings

Edit `server/data/greetings.json`:

```json
{
  "id": 21,
  "text": "Your Vietnamese greeting",
  "translation": "English translation",
  "meaning": "Detailed explanation of meaning",
  "origin": "Cultural or historical background",
  "region": "all|northern|central|southern",
  "calligraphy": "Chinese/Chu Nom characters"
}
```

### Styling

Modify Tailwind theme in `client/tailwind.config.js`:

- Custom colors in `theme.extend.colors.tet`
- Animations in `theme.extend.animation`
- Background gradients

## Future Enhancements

- 🎵 **Voice Recordings** - Add audio of grandparents reading greetings
- 🖼️ **Animated Cards** - Export greetings as shareable images/videos
- 🌐 **Multi-language** - English, Vietnamese, and other languages
- 🔔 **Push Notifications** - Daily greeting reminders
- 👥 **Social Features** - Send greetings to friends in-app
- 📊 **Analytics** - Track most popular greetings

## Deployment

### Frontend (Vercel/Netlify)

1. Connect your GitHub repo
2. Set build command: `npm run build`
3. Set build directory: `dist`
4. Add environment variable: `VITE_API_URL=<your-backend-url>`

### Backend (Heroku/Railway)

1. Deploy server folder
2. Set Node.js buildpack
3. Configure PORT environment variable

## License

MIT License - feel free to use for personal or commercial projects!

## Contributing

Contributions welcome! Please feel free to submit a Pull Request.

---

**Chúc mừng năm mới! 🎊 Phát tài phát lộc! 💰**
