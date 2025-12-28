# 🎊 Lời Chúc Tết - Feature Overview

## ✨ Implemented Features

### 🌳 Interactive Peach Blossom Tree
- **Visual Design**: Beautiful SVG peach blossom tree with pink flowers, brown trunk, and realistic branches
- **Tap Interaction**: Click/tap the tree to receive a random Tet blessing
- **Shake Detection**: On mobile devices, shake your phone to trigger blessings
- **Falling Petals**: 15 animated petals fall from the tree each time it's activated
- **Shake Animation**: Tree shakes when activated for visual feedback
- **Tap Hint**: Animated "Chạm vào cây 🌸" instruction that bounces

### 🎴 Greeting Cards
- **Beautiful Design**: Gradient background with red/gold Vietnamese colors
- **Traditional Calligraphy**: Display greetings in Chữ Nôm (ancient Vietnamese script)
- **Three Languages**: Vietnamese, English translation, and calligraphy
- **Detailed Information**: 
  - Main greeting text
  - English translation
  - Cultural meaning explanation
  - Historical origin
  - Regional tag (Northern, Central, Southern, or All Vietnam)
- **Smooth Animations**: Card spins in with spring animation
- **Decorative Elements**: Lanterns (🏮) and red envelopes (🧧) in corners
- **Floating Petals**: 5 animated petals float around the card
- **Backdrop Blur**: Modern glassmorphism effect

### 📚 Greeting Collection Album
- **Local Storage**: Saves greetings to browser localStorage
- **Grid Layout**: Responsive grid (1/2/3 columns based on screen size)
- **Card Display**: Each saved greeting shown as a beautiful card
- **Remove Functionality**: Delete individual greetings with ✕ button
- **Empty State**: Friendly message when no greetings saved
- **Statistics**: Shows total number of collected greetings
- **Smooth Entrance**: Slides in from right side
- **Staggered Animation**: Cards appear one by one with delay

### 🌍 Regional Filtering
- **Four Options**: 
  - 🇻🇳 Cả nước (All Vietnam)
  - ⬆️ Miền Bắc (Northern)
  - ↔️ Miền Trung (Central)  
  - ⬇️ Miền Nam (Southern)
- **Dropdown Selector**: Beautiful styled select in header
- **Dynamic Filtering**: Backend filters greetings by selected region

### 📅 Daily Greeting
- **Automatic Selection**: Backend calculates daily greeting based on day of year
- **Prominent Display**: Featured banner at top of screen
- **Special Badge**: "⭐ Lời chúc hôm nay" (Today's Blessing)
- **Auto-Load**: Fetches when app opens

### 📤 Sharing Functionality
- **Native Share API**: Uses Web Share API on mobile devices
- **Fallback Copy**: Automatically copies to clipboard on desktop
- **Formatted Text**: Shares greeting with translation and meaning
- **User Feedback**: Alert confirms copy/share action

### 🎨 Visual Design
- **Color Palette**:
  - Tet Red: #DC143C
  - Gold: #FFD700
  - Peach: #FFDAB9
  - Cream: #FFF5E6
  - Dark Red: #8B0000
- **Gradient Background**: Soft watercolor-inspired gradient
- **Typography**: 
  - Noto Serif for body text (Vietnamese-friendly)
  - Ma Shan Zheng for calligraphy
- **Decorative Elements**: Animated lanterns (🏮), dragons (🐉), red envelopes (🧧), confetti (🎊)
- **Shadows & Depth**: Drop shadows and layering for depth

### ⚡ Animations (Framer Motion)
- **Petal Fall**: 4-second falling animation with rotation
- **Float Effect**: Subtle up/down floating motion
- **Shake Effect**: Side-to-side shake animation
- **Card Entrance**: Scale + rotate spring animation
- **Slide In**: Side panel slides for collection view
- **Stagger Children**: Sequential appearance of collection items
- **Rotation**: Continuous rotation for background decorations

### 🔧 Backend API
- **Express Server**: Fast Node.js server
- **CORS Enabled**: Allows frontend requests
- **RESTful Endpoints**:
  - `/api/greetings/random?region=all` - Random greeting
  - `/api/greetings` - All greetings
  - `/api/greetings/region/:region` - By region
  - `/api/greetings/daily` - Daily greeting
  - `/api/health` - Server health check
- **JSON Database**: 20 authentic Vietnamese Tet greetings
- **Error Handling**: Graceful fallbacks

### 📱 Mobile Optimizations
- **Responsive Design**: Works on all screen sizes
- **Touch Friendly**: Large tap targets
- **Shake Detection**: Uses DeviceMotionEvent API
- **Mobile Share**: Native share sheet integration
- **Viewport Meta**: Proper mobile scaling

## 🗄️ Database Content

### 20 Traditional Tet Greetings
Each greeting includes:
- Vietnamese text
- English translation
- Cultural meaning
- Historical origin
- Regional classification
- Traditional calligraphy (Chữ Nôm)

**Regions Covered**:
- **All Vietnam** (12 greetings): Universal blessings like "Chúc mừng năm mới", "An khang thịnh vượng"
- **Northern** (3 greetings): e.g., "Xuân về phúc đến", "Tâm an lý đắc"
- **Central** (2 greetings): e.g., "Tứ bình bát ổn", "Vô tư lự"  
- **Southern** (3 greetings): e.g., "Cung hỷ phát tài", "Tiền vô như nước"

## 🚀 Technical Highlights

- **Modern React**: Hooks (useState, useEffect)
- **Vite Build Tool**: Lightning-fast development
- **Tailwind CSS**: Utility-first styling with custom theme
- **Framer Motion**: Professional animations
- **Axios**: Promise-based HTTP client
- **LocalStorage API**: Persistent data
- **Web Share API**: Native sharing
- **DeviceMotion API**: Shake detection
- **SVG Graphics**: Scalable tree illustration
- **Environment Variables**: Configurable API URL

## 📦 Project Stats

- **Components**: 3 main React components
- **API Endpoints**: 5 endpoints
- **Greetings Database**: 20 authentic blessings
- **Animations**: 7 custom Framer Motion animations
- **Custom Tailwind Classes**: 15+ utility extensions
- **Dependencies**: Minimal, production-ready stack

## 🎯 Future Enhancement Ideas

### Phase 2 (Easy to Add)
- [ ] Sound effects for tree tap
- [ ] More greetings (expand to 50-100)
- [ ] Export greeting as image
- [ ] Dark mode toggle
- [ ] Language selector (Vietnamese/English UI)

### Phase 3 (Medium Difficulty)
- [ ] Voice recordings by Vietnamese elders
- [ ] Animated greeting card templates
- [ ] User accounts (save across devices)
- [ ] Send greetings to friends
- [ ] Calendar view of past greetings

### Phase 4 (Advanced)
- [ ] AI-generated custom greetings
- [ ] Video greetings
- [ ] Social media integration
- [ ] Admin panel to add greetings
- [ ] Analytics dashboard

## 🏆 Best Practices Used

✅ Component-based architecture  
✅ Separation of concerns (frontend/backend)  
✅ Environment variables for configuration  
✅ Responsive design principles  
✅ Semantic HTML  
✅ Accessible UI (WCAG considerations)  
✅ Error handling and fallbacks  
✅ Performance optimization (lazy loading ready)  
✅ Clean code with meaningful names  
✅ RESTful API design  
✅ Version control ready  
✅ Documentation (README, SETUP guide)

---

**Built with ❤️ for Vietnamese Tet 2025**
