// src/pages/Auth/RegisterPage.jsx

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../../components/Layout";
import Input from "../../components/Input";
import Button from "../../components/Button";
import styled from "styled-components";
import { FaArrowLeft } from "react-icons/fa";
import { toast } from "react-toastify";

// ① registerAPI 임포트
import { registerAPI } from "../../api/auth";

const FormWrapper = styled.div`
  max-width: 375px;
  margin: 0 auto;
  padding: 20px;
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
  &:hover { text-decoration: underline; }
`;

const Title = styled.h2`
  font-size: 22px;
  text-align: center;
  margin-bottom: 20px;
`;

const Label = styled.label`
  font-size: 14px;
  font-weight: bold;
  margin-top: 16px;
  display: block;
`;

const ErrorText = styled.div`
  color: #ef4444;
  font-size: 12px;
  margin-top: 4px;
`;

function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    password: "",
    passwordConfirm: "",
    address: "",
    birth: "",
  });
  const [passwordError, setPasswordError] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // 비밀번호 일치 체크
    if (name === "password" || name === "passwordConfirm") {
      setPasswordError(
        name === "passwordConfirm"
          ? value !== form.password
          : form.passwordConfirm !== value
      );
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.passwordConfirm) {
      setPasswordError(true);
      toast.error("비밀번호가 일치하지 않습니다.");
      return;
    }

    try {
      // ② registerAPI 호출
      const { data } = await registerAPI({
        email: form.email,
        password: form.password,
        address: form.address,
        birth: form.birth,
      });
      toast.success(data.message || "회원가입이 완료되었습니다!");
      // ③ 회원가입 후 로그인 페이지로 이동
      setTimeout(() => {
        navigate("/");
      }, 1200);
    } catch (err) {
      console.error(err);
      const msg = err.response?.data?.message || "회원가입에 실패했습니다.";
      toast.error(msg);
    }
  };

  const openPostcode = () => {
    new window.daum.Postcode({
      oncomplete: (data) => {
        setForm((prev) => ({ ...prev, address: data.address }));
      },
    }).open();
  };

  return (
    <Layout>
      <FormWrapper>
        <BackButton onClick={() => navigate(-1)}>
          <FaArrowLeft style={{ marginRight: 6 }} />
          뒤로가기
        </BackButton>

        <Title>회원가입</Title>

        <form onSubmit={handleSubmit}>
          <Label>이메일</Label>
          <Input
            type="email"
            name="email"
            placeholder="이메일을 입력하세요"
            value={form.email}
            onChange={handleChange}
            required
          />

          <Label>비밀번호</Label>
          <Input
            type="password"
            name="password"
            placeholder="비밀번호를 입력하세요"
            value={form.password}
            onChange={handleChange}
            required
          />

          <Label>비밀번호 확인</Label>
          <Input
            type="password"
            name="passwordConfirm"
            placeholder="비밀번호를 다시 입력하세요"
            value={form.passwordConfirm}
            onChange={handleChange}
            required
          />
          {passwordError && <ErrorText>비밀번호가 일치하지 않습니다.</ErrorText>}

          <Label>주소</Label>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
            <Input
              type="text"
              name="address"
              placeholder="주소를 검색하세요"
              value={form.address}
              readOnly
              required
              style={{ flex: 1 }}
            />
            <button
              type="button"
              onClick={openPostcode}
              style={{
                width: 80,
                height: 40,
                backgroundColor: "#4f46e5",
                color: "white",
                border: "none",
                borderRadius: 6,
                fontSize: 14,
                fontWeight: "bold",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              검색
            </button>
          </div>

          <Label>생년월일</Label>
          <Input
            type="date"
            name="birth"
            value={form.birth}
            onChange={handleChange}
            required
          />

          <Button type="submit" style={{ marginTop: 20, width: "100%" }}>
            가입하기
          </Button>
        </form>
      </FormWrapper>
    </Layout>
  );
}

export default RegisterPage;
