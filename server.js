const express = require('express');
const axios = require('axios');
const cors = require('cors');
const NodeCache = require('node-cache');
require('dotenv').config();

const app = express();
const cache = new NodeCache({ stdTTL: 600 }); // 10-minute cache
app.use(cors());

const W_API_KEY = process.env.WEATHER_API_KEY;

app.get('/api/full-weather', async (req, res) => {
    const { city } = req.query;
    if (!city) return res.status(400).json({ error: "City is required" });

    // Check Cache
    const cachedData = cache.get(city);
    if (cachedData) return res.json(cachedData);

    try {
        // Get Forecast (includes Hourly, AQI, and Moon Phase)
        const response = await axios.get(`https://api.weatherapi.com/v1/forecast.json`, {
            params: { key: W_API_KEY, q: city, days: 2, aqi: 'yes' }
        });

        const data = response.data;
        const current = data.current;
        const astro = data.forecast.forecastday[0].astro;

        // Optimized Payload for Skeleton UI
        const payload = {
            location: data.location.name,
            current: {
                temp: current.temp_c,
                condition: current.condition.text,
                conditionCode: current.condition.code,
                humidity: current.humidity,
                precip: current.precip_mm,
                uv: current.uv,
                aqi: current.air_quality['us-epa-index'], // 1=Good, 2=Mod, etc.
                isDay: current.is_day
            },
            astronomy: {
                moon_phase: astro.moon_phase,
                moon_illumination: astro.moon_illumination,
                sunrise: astro.sunrise,
                sunset: astro.sunset
            },
            hourly: data.forecast.forecastday[0].hour.map(h => ({
                time: h.time.split(' ')[1],
                temp: h.temp_c,
                condition: h.condition.text
            })),
            // Curious Mode: Activity Logic
            curiousMode: {
                impacts: {
                    stargazing: (current.cloud < 20 && astro.moon_illumination < 50) ? "Excellent" : "Limited Visibility",
                    outdoor_fitness: current.uv < 6 && current.temp_c < 30 ? "Safe" : "Caution: Heat/UV",
                    mosquito_activity: current.humidity > 70 ? "High" : "Low"
                }
            },
            // Ambient Mapping
            visualSync: {
                animation: getAnimationType(current.condition.code),
                sound: getSoundPath(current.condition.code)
            }
        };

        cache.set(city, payload);
        res.json(payload);
    } catch (err) {
        res.status(500).json({ error: "Failed to fetch weather" });
    }
});

function getAnimationType(code) {
    if (code === 1000) return 'SUNNY_FLARE';
    if (code >= 1003 && code <= 1030) return 'CLOUDY_DRIFT';
    if (code >= 1063) return 'RAIN_STREAKS';
    return 'STARRY_NIGHT';
}

function getSoundPath(code) {
    if (code >= 1063) return '/sounds/soft-rain.mp3';
    return '/sounds/clean-wind.mp3';
}

app.listen(5000, () => console.log('Weather Engine Active on 5000'));