// Función para obtener pronóstico del clima usando Open-Meteo API
export async function fetchForecast(lat: number, lon: number, days: number = 7) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}` +
    `&daily=temperature_2m_min,temperature_2m_max,temperature_2m_mean,` +
    `precipitation_sum,rain_sum,precipitation_hours,` +
    `precipitation_probability_mean,precipitation_probability_max,` +
    `wind_speed_10m_max,relative_humidity_2m_max,sunrise,sunset` +
    `&hourly=temperature_2m,precipitation_probability,precipitation,rain,uv_index,` +
    `wind_speed_10m,wind_direction_10m,wind_gusts_10m,relative_humidity_2m,dew_point_2m,` +
    `visibility,surface_pressure` +
    `&forecast_days=${days}&timezone=auto&wind_speed_unit=kmh&precipitation_unit=mm`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Error al obtener pronóstico del clima');
  }
  
  const data = await response.json();
  return data;
}

// Función para obtener datos climatológicos históricos usando NASA POWER API
export async function fetchClima(lat: number, lon: number, startDate: string, endDate: string) {
  const url = `https://power.larc.nasa.gov/api/temporal/daily/point` +
    `?parameters=T2M,PRECTOTCORR,WS2M,RH2M` +
    `&community=RE&longitude=${lon}&latitude=${lat}` +
    `&start=${startDate}&end=${endDate}&format=JSON`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Error al obtener datos climatológicos');
  }
  
  const data = await response.json();
  return data;
}

// Función para determinar si hay riesgo climático
export function analyzeWeatherRisks(forecastData: any) {
  const risks = [];
  const daily = forecastData.daily;
  
  // Verificar los próximos 3 días
  for (let i = 0; i < Math.min(3, daily.time.length); i++) {
    const date = daily.time[i];
    const precipProb = daily.precipitation_probability_max[i];
    const tempMax = daily.temperature_2m_max[i];
    const tempMin = daily.temperature_2m_min[i];
    const windSpeed = daily.wind_speed_10m_max[i];
    
    // Riesgo de lluvia intensa
    if (precipProb > 70) {
      risks.push({
        type: 'rain',
        severity: 'high',
        date,
        message: `Alta probabilidad de lluvia (${precipProb}%)`,
        icon: '🌧️'
      });
    }
    
    // Riesgo de calor extremo
    if (tempMax > 35) {
      risks.push({
        type: 'heat',
        severity: 'high',
        date,
        message: `Calor extremo (${tempMax.toFixed(1)}°C)`,
        icon: '🔥'
      });
    }
    
    // Riesgo de helada
    if (tempMin < 0) {
      risks.push({
        type: 'frost',
        severity: 'critical',
        date,
        message: `Riesgo de helada (${tempMin.toFixed(1)}°C)`,
        icon: '❄️'
      });
    }
    
    // Riesgo de vientos fuertes
    if (windSpeed > 50) {
      risks.push({
        type: 'wind',
        severity: 'medium',
        date,
        message: `Vientos fuertes (${windSpeed.toFixed(0)} km/h)`,
        icon: '💨'
      });
    }
  }
  
  return risks;
}

// Función para obtener el ícono del clima según código
export function getWeatherIcon(precipProb: number, temp: number): string {
  if (precipProb > 50) {
    return 'rain';
  } else if (temp > 30) {
    return 'sun';
  } else if (temp < 10) {
    return 'partly-cloudy';
  } else if (precipProb > 20) {
    return 'partly-cloudy';
  } else {
    return 'sun';
  }
}
