import { client } from '../lib/client';

/**
 * 오늘의 날씨 조회
 * GET /weather?location=서울 강남구
 */
export const getWeatherAPI = (location) =>
  client.get('/weather', { params: { location } });
