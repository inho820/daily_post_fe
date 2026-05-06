// src/pages/Diary/DiaryReadPage.jsx

import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import Layout from "../../components/Layout";
import Button from "../../components/Button";
import styled from "styled-components";
import { FaArrowLeft, FaEdit, FaTrash, FaStar, FaRegStar } from "react-icons/fa";
import { toast } from "react-toastify";

import { getDiaryAPI, deleteDiaryAPI } from "../../api/diary";
import {
  getFavoritesAPI,
  addToFavoritesAPI,
  removeFromFavoritesAPI,
} from "../../api/favorites";

import { Mood } from '../../utils/mood';

const DiaryCard = styled.div`
  max-width: 375px;
  margin: 20px auto;
  padding: 20px;
  border-radius: 12px;
  background-color: #f9fafb;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const BackButton = styled.button`
  background: none;
  border: none;
  font-size: 16px;
  display: flex;
  align-items: center;
  color: #4f46e5;
  cursor: pointer;
  margin-bottom: 12px;

  &:hover {
    text-decoration: underline;
  }
`;

const Title = styled.h2`
  font-size: 22px;
  text-align: center;
  margin-bottom: 16px;
`;

const Info = styled.div`
  font-size: 14px;
  color: #6b7280;
  margin-bottom: 8px;
`;

const Content = styled.p`
  font-size: 16px;
  color: #374151;
  margin-top: 16px;
  white-space: pre-wrap;
`;

const ButtonGroup = styled.div`
  margin-top: 24px;
  display: flex;
  justify-content: center;
  gap: 12px;
`;

function DiaryReadPage() {
  const { diaryId } = useParams();
  const navigate = useNavigate();
  const { user } = useSelector(( state ) => ({ user: state.auth.user }));

  const [diary, setDiary] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);
  const [loadingFav, setLoadingFav] = useState(true);

  // 1) 일기 데이터 로드
  useEffect(() => {
    (async () => {
      try {
        const { data } = await getDiaryAPI(diaryId);
        setDiary(data.data);
      } catch {
        toast.error("일기를 불러오는 데 실패했습니다.");
      }
    })();
  }, [diaryId]);

  // 2) 즐겨찾기 여부 로드
  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const { data } = await getFavoritesAPI();
        console.log(data)
        setIsFavorite(data.data.some(fav => fav.id === Number(diaryId)));
      } catch {
        toast.error("즐겨찾기 상태를 불러오지 못했습니다.");
      } finally {
        setLoadingFav(false);
      }
    })();
  }, [user, diaryId]);

  // 삭제 핸들러
  const handleDelete = async () => {
    if (!window.confirm("정말 삭제하시겠습니까?")) return;
    try {
      await deleteDiaryAPI(diaryId);
      toast.success("일기가 삭제되었습니다.");
      navigate("/main");
    } catch {
      toast.error("삭제에 실패했습니다.");
    }
  };

  // 수정 핸들러
  const handleEdit = () => {
    navigate(`/diary/${diaryId}/edit`);
  };

  // 즐겨찾기 토글
  const toggleFavorite = async () => {
    if (loadingFav) return;
    try {
      if (isFavorite) {
        await removeFromFavoritesAPI(diaryId);
        toast.info("즐겨찾기에서 제거되었습니다.");
      } else {
        await addToFavoritesAPI(diaryId);
        toast.success("즐겨찾기에 추가되었습니다.");
      }
      setIsFavorite(!isFavorite);
    } catch {
      toast.error("즐겨찾기 처리 중 오류가 발생했습니다.");
    }
  };

  if (!diary) return null;

  const isMine = user && diary.user?.id === user.id;

  return (
    <Layout>
      <DiaryCard>
        <BackButton onClick={() => navigate(-1)}>
          <FaArrowLeft style={{ marginRight: 6 }} />
          뒤로가기
        </BackButton>

        <Title>{diary.title}</Title>
        <div style={{ fontSize: '24px', textAlign: 'center', margin: '8px 0' }}>
          {Mood[diary.mood]}
        </div>
        <Info>📍 장소: {diary.location}</Info>
        <Info>📅 날짜: {new Date(diary.createdAt).toLocaleDateString()}</Info>
        <Info>🌤️ 날씨: {diary.weather}</Info>

        <Content>{diary.content}</Content>

        <ButtonGroup>
          {isMine ? (
            <>
              <Button onClick={handleEdit}><FaEdit /> 수정</Button>
              <Button onClick={handleDelete} style={{ backgroundColor: "#ef4444" }}>
                <FaTrash /> 삭제
              </Button>
            </>
          ) : (
            <Button onClick={toggleFavorite}>
              {isFavorite ? <FaStar /> : <FaRegStar />}{" "}
              {isFavorite ? "즐겨찾기 해제" : "즐겨찾기"}
            </Button>
          )}
        </ButtonGroup>
      </DiaryCard>
    </Layout>
  );
}

export default DiaryReadPage;
