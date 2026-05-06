// src/api/diary.js
import { client } from '../lib/client';

// 일기 생성
export const createDiaryAPI = ({ title, location, content, isPublic }) =>
  client.post('/diaries', { title, location, content, isPublic });

// 단일 일기 조회
export const getDiaryAPI = (id) =>
  client.get(`/diaries/${id}`);

// 일기 수정
export const updateDiaryAPI = (id, { title, location, content, isPublic }) =>
  client.patch(`/diaries/${id}`, { title, location, content, isPublic });

// 일기 삭제
export const deleteDiaryAPI = (id) =>
  client.delete(`/diaries/${id}`);

//(추가) 리스트 조회 (페이징 및 검색)
export const getDiariesAPI = ({ page = 1, limit = 10, searchTerm = '' }) =>
  client.get('/diaries', { params: { page, limit, searchTerm } });

export const getDiaryByDateAPI = (date) =>
  client.get('/diaries/check', { params: { date } });
