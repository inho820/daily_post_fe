// src/pages/User/MyPage.jsx

import React, { useEffect, useState } from "react";
import { useNavigate }                from "react-router-dom";
import Layout                         from "../../components/Layout";
import Button                         from "../../components/Button";
import styled                         from "styled-components";
import { toast }                      from "react-toastify";

import { getProfileAPI }   from "../../api/user";
import { getFavoritesAPI } from "../../api/favorites";

const Wrapper = styled.div`
  max-width: 375px;
  margin: 0 auto;
  padding: 20px;
`;

const ProfileCard = styled.div`
  background-color: #f9fafb;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 24px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
`;

const InfoItem = styled.div`
  font-size: 14px;
  color: #374151;
  margin-bottom: 8px;
`;

const SectionTitle = styled.h3`
  font-size: 18px;
  font-weight: bold;
  margin: 20px 0 10px;
  color: #111827;
`;

const FavoriteList = styled.div`
  max-height: 300px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const FavoriteItem = styled.div`
  background-color: #f3f4f6;
  padding: 12px;
  border-radius: 8px;
  font-size: 14px;
  color: #374151;
  cursor: pointer;
  &:hover { background-color: #e5e7eb; }
`;

function MyPage() {
  const navigate = useNavigate();
  const [userInfo, setUserInfo]         = useState(null);
  const [favorites, setFavorites]       = useState([]);
  const [loadingProfile, setLoadingProfile]     = useState(true);
  const [loadingFavorites, setLoadingFavorites] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getProfileAPI();
        setUserInfo(data.data);
      } catch (err) {
        console.error(err);
        toast.error("내 정보 조회에 실패했습니다.");
      } finally {
        setLoadingProfile(false);
      }
    })();
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getFavoritesAPI();
        setFavorites(data.data);
      } catch (err) {
        console.error(err);
        toast.error("즐겨찾기 목록을 불러오지 못했습니다.");
      } finally {
        setLoadingFavorites(false);
      }
    })();
  }, []);

  const handleEditProfile = () => {
    navigate("/mypage/edit");
  };

  const handleLogout = () => {
    // 토큰 제거
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    // 로그인 페이지로 이동
    navigate("/login");
  };

  const handleFavoriteClick = (id) => {
    navigate(`/diary/${id}`);
  };

  if (loadingProfile) {
    return <Layout>내 정보를 불러오는 중…</Layout>;
  }

  return (
    <Layout>
      <Wrapper>
        <h2 style={{ textAlign: "center", fontSize: 22, marginBottom: 20 }}>
          마이페이지
        </h2>

        <ProfileCard>
          <InfoItem>📧 이메일: {userInfo.email}</InfoItem>
          <InfoItem>🏠 주소: {userInfo.address}</InfoItem>
          <InfoItem>🎂 생년월일: {userInfo.birth}</InfoItem>

          <Button
            type="button"
            onClick={handleEditProfile}
            style={{ marginTop: 20, width: "100%" }}
          >
            내 정보 수정
          </Button>

          <Button
            type="button"
            onClick={handleLogout}
            style={{
              marginTop: 12,
              width: "100%",
              backgroundColor: "#ef4444",
              color: "white",
            }}
          >
            로그아웃
          </Button>
        </ProfileCard>

        <SectionTitle>⭐ 즐겨찾기한 일기</SectionTitle>

        {loadingFavorites ? (
          <div>즐겨찾기 불러오는 중…</div>
        ) : favorites.length === 0 ? (
          <div style={{ fontSize: 14, color: "#6b7280" }}>
            즐겨찾기한 일기가 없습니다.
          </div>
        ) : (
          <FavoriteList>
            {favorites.map((item) => (
              <FavoriteItem
                key={item.id}
                onClick={() => handleFavoriteClick(item.id)}
              >
                {item.title}
              </FavoriteItem>
            ))}
          </FavoriteList>
        )}
      </Wrapper>
    </Layout>
  );
}

export default MyPage;
