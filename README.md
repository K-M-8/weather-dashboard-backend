# Weather Dashboard – Backend

A REST API backend built with JavaScript (Node.js) that serves 
comprehensive real-time weather data for any city.

## What it does

- Fetches live weather data using a free Weather API
- Returns current conditions: temperature, humidity, UV index, 
  AQI, precipitation
- Provides 24-hour hourly forecasts
- Includes astronomy data: sunrise, sunset, moon phase, 
  moon illumination
- Generates contextual insights: outdoor fitness rating, 
  mosquito activity, curious mode impacts
- Returns visual sync metadata for frontend animations

## Endpoint

GET /api/full-weather?city={cityname}

## Tech Stack

- Node.js
- Weather API (free tier)

## Sample Response

Returns JSON with location, current conditions, hourly array,
astronomy object, curiousMode impacts, and visualSync metadata.

## Note

This is the backend component of a team project. 
Frontend was built separately by teammates.
