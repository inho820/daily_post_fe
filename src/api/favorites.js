// src/api/favorites.js
import { client } from '../lib/client';

/**
 * 내 즐겨찾기 일기 리스트 조회
 * GET /favorites
 */
export const getFavoritesAPI = () =>
  client.get('/favorites');

/**
 * 일기 즐겨찾기 추가
 * POST /favorites/:diaryId
 */
export const addToFavoritesAPI = (diaryId) =>
  client.post(`/favorites/${diaryId}`);

/**
 * 일기 즐겨찾기 삭제
 * DELETE /favorites/:diaryId
 */
export const removeFromFavoritesAPI = (diaryId) =>
  client.delete(`/favorites/${diaryId}`);
