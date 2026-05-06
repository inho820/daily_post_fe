import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";
import MainPage from "./pages/Main/MainPage";
import DiaryWritePage from "./pages/Diary/DiaryWritePage";
import DiaryReadPage from "./pages/Diary/DiaryReadPage";
import DiaryEditPage from "./pages/Diary/DiaryEditPage";
import OthersDiaryPage from "./pages/Others/OthersDiaryPage";
import MyPage from "./pages/User/MyPage";
import EditProfilePage from "./pages/User/EditProfilePage";

import * as authAPI from "./stores/modules/auth";

function App() {

  const dispatch = useDispatch();
  const user = useSelector(state => state.auth.user);

  useEffect(() => {
    if(!user){
      getMe();
    }
  },[])

  const getMe = async () => {
    try {
       await dispatch(authAPI.me());
    } catch (e) {
      console.log(e);
    }
  }

  return (
    <Router>
      <Routes>
        {/* 처음 접속 시 로그인 페이지로 리다이렉트 */}
        <Route path="/" element={<Navigate to="/login" replace />} />

        {/* 인증 */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* 메인 (달력) */}
        <Route path="/main" element={<MainPage />} />

        {/* 일기 */}
        <Route path="/diary/write" element={<DiaryWritePage />} />
        <Route path="/diary/:diaryId" element={<DiaryReadPage />} />
        <Route path="/diary/:diaryId/edit" element={<DiaryEditPage />} />

        {/* 다른 사람 일기 */}
        <Route path="/others" element={<OthersDiaryPage />} />

        {/* 마이페이지 */}
        <Route path="/mypage" element={<MyPage />} />
        <Route path="/mypage/edit" element={<EditProfilePage />} />

        {/* 추후: 404 페이지 설정 가능 */}
      </Routes>
    </Router>
  );
}

export default App;
