// src/lib/client.js
import axios from 'axios';

export const client = axios.create({
  baseURL: `${process.env.REACT_APP_API_URL}/api`,
});

// 요청 시 accessToken 헤더 자동 추가
client.interceptors.request.use(
  config => {
    const token = localStorage.getItem('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  error => Promise.reject(error),
);

// 응답 에러 처리 (401일 때 토큰 재발급)
client.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;

    // ── 여기에 한 줄만 추가 ──
    if (originalRequest.url?.includes('/auth/refresh')) {
      // 리프레시 자체에서 401이 떨어지면 더 이상 재시도 금지
      return Promise.reject(error);
    }

    if (
      error.response?.status === 401 &&
      !originalRequest._retry
    ) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('refreshToken');
      if (refreshToken && refreshToken !== 'undefined') {
        try {
          const { data } = await axios.post(
            `${process.env.REACT_APP_API_URL}/api/auth/refresh`,
            { refreshToken },
            { headers: { Authorization: `Bearer ${refreshToken}` } }
          );
          const { accessToken, refreshToken: newRefresh } = data.data;
          localStorage.setItem('accessToken', accessToken);
          localStorage.setItem('refreshToken', newRefresh);

          // 새 토큰으로 원래 요청 재시도
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return client(originalRequest);
        } catch {
          localStorage.removeItem('accessToken');
          localStorage.removeItem('refreshToken');
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);


