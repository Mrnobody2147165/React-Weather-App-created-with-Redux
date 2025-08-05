import React from 'react';
import { useSelector } from 'react-redux';
import './weather.css';

const Weather = () => {
  const weatherData = useSelector((state) => state.weather.weatherData);
  const error = useSelector((state) => state.weather.error);
  const isLoading = useSelector((state) => state.weather.isLoading);

  const id = weatherData?.weather?.[0]?.id ?? '';
  let icon;

  if (id > 200 && id < 300) {
    icon = <h1 id='icon'>⛈️</h1>;
  } else if (id > 300 && id < 500) {
    icon = <h1 id='icon'>🌦️</h1>;
  } else if (id > 500 && id < 600) {
    icon = <h1 id='icon'>🌧️</h1>;
  } else if (id > 600 && id < 700) {
    icon = <h1 id='icon'>🌨️</h1>;
  } else if (id > 700 && id < 800) {
    icon = <h1 id='icon'>🌫️</h1>;
  } else if (id === 800) {
    icon = <h1 id='icon'>☀️</h1>;
  } else if (id > 800) {
    icon = <h1 id='icon'>☁️</h1>;
  }

  if (isLoading) {
    return <h1>Loading .......</h1>;
  }

  if (error) {
    return <h1>{error}</h1>;
  }

  if (!weatherData || !weatherData.main || !weatherData.weather || !weatherData.wind) {
    return <h1>No weather data available.</h1>;
  }

  return (
    <div>
      <h2>{weatherData.name}</h2>
      {icon}
      <h3>Description: {weatherData.weather[0]?.description}</h3>
      <h3>Temperature: {weatherData.main?.temp} 🌡️</h3>
      <h3>Humidity: {weatherData.main?.humidity}%</h3>
      <h3>Wind Speed: {weatherData.wind?.speed} m/s</h3>
    </div>
  );
};

export default Weather;