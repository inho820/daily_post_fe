import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Layout from "../../components/Layout";
import Input from "../../components/Input";
import Button from "../../components/Button";
import styled from "styled-components";
import { FaArrowLeft } from "react-icons/fa";
import { toast } from "react-toastify";

import { getDiaryAPI, updateDiaryAPI } from "../../api/diary";

import { Mood } from '../../utils/mood';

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

  &:hover {
    text-decoration: underline;
  }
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

const TextArea = styled.textarea`
  width: 100%;
  height: 150px;
  margin-top: 8px;
  padding: 10px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  resize: none;

  &:focus {
    outline: none;
    border-color: #4f46e5;
  }
`;

const RadioGroup = styled.div`
  margin-top: 8px;
  display: flex;
  gap: 20px;
  align-items: center;
  font-size: 16px;

  label {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  input[type="radio"] {
    accent-color: #4f46e5;
  }
`;

const MoodGroup = styled.div`
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 12px;
`;

function DiaryEditPage() {
  const { diaryId } = useParams();
  const navigate    = useNavigate();
  const [form, setForm] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const { data } = await getDiaryAPI(diaryId);
        setForm({
          title:    data.data.title,
          location: data.data.location,
          content:  data.data.content,
          isPublic: data.data.isPublic,
          mood:     data.data.mood,
        });
      } catch {
        toast.error("일기를 불러오지 못했습니다.");
      }
    })();
  }, [diaryId]);

  const handleChange = e => {
    const { name, value, type } = e.target;
    setForm(prev => ({
      ...prev,
      [name]: type === "radio" ? (value === "true") : value,
    }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await updateDiaryAPI(diaryId, form);
      toast.success("일기가 수정되었습니다!");
      navigate(`/diary/${diaryId}`);
    } catch {
      toast.error("수정에 실패했습니다.");
    }
  };

  if (!form) return null;

  return (
    <Layout>
      <FormWrapper>
        <BackButton onClick={() => navigate(-1)}>
          <FaArrowLeft style={{ marginRight: 6 }} /> 뒤로가기
        </BackButton>

        <Title>일기 수정</Title>
        <form onSubmit={handleSubmit}>
          <Label>제목</Label>
          <Input name="title" value={form.title} onChange={handleChange} required />

          <MoodGroup>
            {Object.entries(Mood).map(([key, Emoji]) => (
              <label key={key} style={{ fontSize: '24px', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="mood"
                  value={key}
                  checked={form.mood === key}
                  onChange={() => {setForm(f => ({ ...f, mood: key })); console.log(key) }}
                  style={{ display: 'none' }}
                />
                {Emoji}
              </label>
            ))}
          </MoodGroup>

          <Label>장소</Label>
          <Input name="location" value={form.location} onChange={handleChange} required />

          <Label>내용</Label>
          <TextArea name="content" value={form.content} onChange={handleChange} required />

          <Label>공개 여부</Label>
          <RadioGroup>
            <label>
              <input
                type="radio"
                name="isPublic"
                value="true"
                checked={form.isPublic === true}
                onChange={handleChange}
              />
              공개
            </label>
            <label>
              <input
                type="radio"
                name="isPublic"
                value="false"
                checked={form.isPublic === false}
                onChange={handleChange}
              />
              비공개
            </label>
          </RadioGroup>

          <Button type="submit" style={{ marginTop: 20, width: "100%" }}>
            수정하기
          </Button>
        </form>
      </FormWrapper>
    </Layout>
  );
}

export default DiaryEditPage;