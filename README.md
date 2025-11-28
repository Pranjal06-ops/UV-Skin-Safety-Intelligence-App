# UV & Skin Safety Intelligence App

**React app that provides personalized UV guidance, estimated time-to-burn, and SPF recommendations using OpenWeatherMap data.**

---

## Features

- Real-time UV index lookup by city (via OpenWeatherMap).
- 24-hour UV forecast chart.
- Personalized estimation of minutes until sunburn (no protection) based on Fitzpatrick skin type.
- Recommended SPF to extend safe sun exposure.
- Practical protection tips and UV category reference.

---

## Live prediction notes & accuracy

This project uses a simplified, transparent model to estimate time-to-burn and SPF recommendations:

- The app uses a baseline "minutes-to-burn at UV=1" per Fitzpatrick skin type (conservative estimates).
- Estimated time-to-burn = baselineMinutes / UVindex.
- Recommended SPF is calculated to extend unprotected time to a target (default 60 minutes).
- **Important:** These are estimations for guidance only — not medical advice. Always follow local public health guidance and dermatologist recommendations.

---

## Getting started (GitHub-ready)

1. **Clone the repo**
```bash
git clone <repo-url>
cd uv-skin-safety-app
```

2. **Install dependencies**
```bash
npm install
```

3. **Set your OpenWeatherMap API key**

Create a `.env` file in the project root with:
```
REACT_APP_OWM_API_KEY=your_openweathermap_api_key_here
```
> You can get a free API key from https://openweathermap.org/api (use the One Call or One Call 2.5 / 3.0 endpoints).

4. **Start the app**
```bash
npm start
```

---

## Project structure

```
uv-skin-safety-app/
├─ public/
│  └─ index.html
├─ src/
│  ├─ components/
│  │  └─ UVDashboard.jsx
│  ├─ utils/
│  │  └─ uvUtils.js
│  ├─ App.jsx
│  ├─ index.js
│  └─ styles.css
├─ package.json
└─ README.md
```

---

## Why this project stands out

- Unique daily-life utility targeting skin safety and UV exposure.
- Strong combination of **React**, **data visualization (Chart.js)**, and **real-world API integration**.
- Clear, well-documented logic and an easy path for extension (alerts, local storage, user profiles, mobile-friendly design).

---

## Extensions & Ideas

- Add geolocation-based automatic location detection.
- Push notifications for high UV alerts.
- Store user profiles and preferences.
- Add skin-type calibration using user feedback (e.g., how quickly user burns) to improve personalization.
- Add cloud deployment with a small backend to hide API keys.

---

## License & Disclaimer

This project is for educational/demo purposes. The estimations are **not medical advice**. Consult professionals for health-related guidance.

---
