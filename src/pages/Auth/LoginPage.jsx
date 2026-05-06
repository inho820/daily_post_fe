// src/pages/Auth/LoginPage.jsx

import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { changeField, initialize, login, me } from "../../stores/modules/auth";
import Layout from "../../components/Layout";
import Input from "../../components/Input";
import Button from "../../components/Button";
import styled from "styled-components";

const CenterWrapper = styled.div`
  max-width: 375px;
  margin: 0 auto;
  padding: 20px;
  height: calc(100vh - 40px);
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
`;

const FormBox = styled.div`
  width: 100%;
  max-width: 320px;
  height: fit-content;
`;

function LoginPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loginForm, auth, authError, user } = useSelector(({ auth }) => ({
    loginForm: auth.loginForm,
    auth: auth.auth,
    authError: auth.authError,
    user: auth.user,
  }));

  // 페이지 언마운트 시 폼 초기화
  useEffect(() => {
    dispatch(initialize());
  }, [dispatch]);

  // 로그인 성공 시 토큰은 이미 localStorage에 저장되고, me 액션으로 user 정보 가져오기
  useEffect(() => {
    if (auth) {
      dispatch(me());
    }
  }, [auth, dispatch]);

  // user 정보가 들어오면 메인으로 이동
  useEffect(() => {
    if (user) {
      navigate("/main");
    }
  }, [user, navigate]);

  const onChange = e => {
    const { name, value } = e.target;
    dispatch(changeField({ form: "loginForm", key: name, value }));
  };

  const onSubmit = async (e) =>  {
    e.preventDefault();
    const { email, password } = loginForm;
    try{
      const res = await dispatch(login({ email, password }));
      console.log(res.data);
    }catch(e){
      console.log(e.response.data);
    }
  };

  return (
    <Layout>
      <CenterWrapper>
        <FormBox>
          <h1 style={{ fontSize: 28, marginBottom: 8, fontWeight: "bold", color: "#4f46e5" }}>
            WeatherDiary
          </h1>
          <h2 style={{ fontSize: 24, marginBottom: 20 }}>로그인</h2>

          <form onSubmit={onSubmit}>
            <Input
              type="email"
              name="email"
              placeholder="이메일 입력"
              value={loginForm.email}
              onChange={onChange}
              required
            />
            <Input
              type="password"
              name="password"
              placeholder="비밀번호 입력"
              value={loginForm.password}
              onChange={onChange}
              required
            />
            {authError && (
              <div style={{ color: "red", marginTop: 8 }}>
                로그인 실패: {authError.response?.data?.message || authError.message}
              </div>
            )}
            <Button type="submit" style={{ marginTop: 16, width: "100%" }}>
              로그인
            </Button>
          </form>

          <div style={{ marginTop: 12 }}>
            아직 회원이 아니신가요?{" "}
            <span
              style={{ color: "#4f46e5", cursor: "pointer" }}
              onClick={() => navigate("/register")}
            >
              회원가입
            </span>
          </div>
        </FormBox>
      </CenterWrapper>
    </Layout>
  );
}

export default LoginPage;
