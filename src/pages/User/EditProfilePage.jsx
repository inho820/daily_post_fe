import React, { useState, useEffect } from "react";
import { useNavigate }                   from "react-router-dom";
import Layout                            from "../../components/Layout";
import Input                             from "../../components/Input";
import Button                            from "../../components/Button";
import styled                            from "styled-components";
import { FaArrowLeft }                   from "react-icons/fa";
import { toast }                         from "react-toastify";

import { getProfileAPI, updateProfileAPI } from "../../api/user";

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

function EditProfilePage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    email: "",
    address: "",
    birth: "",
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordError, setPasswordError] = useState("");

  // 마운트 시 내 정보 조회
  useEffect(() => {
    (async () => {
      try {
        const { data } = await getProfileAPI();
        setForm(prev => ({
          ...prev,
          email: data.data.email,
          address: data.data.address,
          birth:   data.data.birth,
        }));
      } catch (err) {
        toast.error("내 정보 조회에 실패했습니다.");
      }
    })();
  }, []);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
    setPasswordError("");
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (form.newPassword !== form.confirmPassword) {
      setPasswordError("새 비밀번호가 일치하지 않습니다.");
      return;
    }

    try {
      await updateProfileAPI({
        address:    form.address,
        oldPassword: form.oldPassword,
        newPassword: form.newPassword,
      });
      toast.success("내 정보가 수정되었습니다!");
      setTimeout(() => navigate("/mypage"), 1000);
    } catch (err) {
      const msg = err.response?.data?.message || "수정에 실패했습니다.";
      toast.error(msg);
    }
  };

  return (
    <Layout>
      <FormWrapper>
        <BackButton onClick={() => navigate(-1)}>
          <FaArrowLeft style={{ marginRight: 6 }} /> 뒤로가기
        </BackButton>
        <Title>내 정보 수정</Title>

        <form onSubmit={handleSubmit}>
          <Label>이메일</Label>
          <Input type="email" name="email" value={form.email} readOnly />

          <Label>주소</Label>
          <Input
            type="text"
            name="address"
            value={form.address}
            onChange={handleChange}
            required
          />

          <Label>기존 비밀번호</Label>
          <Input
            type="password"
            name="oldPassword"
            placeholder="기존 비밀번호"
            value={form.oldPassword}
            onChange={handleChange}
            required
          />

          <Label>새 비밀번호</Label>
          <Input
            type="password"
            name="newPassword"
            placeholder="새 비밀번호"
            value={form.newPassword}
            onChange={handleChange}
          />

          <Label>새 비밀번호 확인</Label>
          <Input
            type="password"
            name="confirmPassword"
            placeholder="비밀번호 확인"
            value={form.confirmPassword}
            onChange={handleChange}
          />

          {passwordError && (
            <div style={{ color: "red", fontSize: 12, marginTop: 8 }}>
              {passwordError}
            </div>
          )}

          <Button type="submit" style={{ marginTop: 20, width: "100%" }}>
            수정하기
          </Button>
        </form>
      </FormWrapper>
    </Layout>
  );
}

export default EditProfilePage;
