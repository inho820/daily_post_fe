// src/pages/Main/MainPage.jsx

import React, { useState, useEffect } from "react";
import { useNavigate }                from "react-router-dom";
import Layout                         from "../../components/Layout";
import StyledCalendar                 from "../../components/StyledCalendar";
import "react-calendar/dist/Calendar.css";
import styled                         from "styled-components";
import dayjs                         from "dayjs";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";

import { getDiaryByDateAPI } from "../../api/diary";
import { getWeatherAPI }     from "../../api/weather";
import * as weatherAPI from "../../stores/modules/weather";

const CalendarWrapper = styled.div`
  max-width: 375px;
  margin: 0 auto;
  padding: 20px;
`;

const InfoBox = styled.div`
  margin-top: 20px;
  padding: 16px;
  background: #f9fafb;
  border-radius: 8px;
  text-align: center;
  font-size: 14px;
  color: #374151;
`;

export default function MainPage() {
  const [value, setValue]       = useState(new Date());
  const navigate                = useNavigate();
  const weather = useSelector(({ weather }) => weather.weather);

  const dispatch = useDispatch();

  // 오늘 위치 기반 날씨 불러오기
  useEffect(() => {
   getWeather();
  }, []);

  const getWeather = async () => {
    try {
      if(!weather){
          const res = await dispatch(weatherAPI.getWeather());
      }
      } catch(e) {
        console.log(e);
      }
  }

  const handleDateChange = async (date) => {
    setValue(date);
    const pad = num => num.toString().padStart(2, "0");
    const ds  = `${date.getFullYear()}-${pad(date.getMonth()+1)}-${pad(date.getDate())}`;
    if(ds > dayjs(new Date()).format("YYYY-MM-DD")) {
      toast.error("미래의 일기는 작성할 수 없습니다.");
      return;
    }
    try {
      const { data } = await getDiaryByDateAPI(ds);
      if (data?.data !== null && data.data.id) {
        navigate(`/diary/${data.data.id}`);
      } else {
        navigate(`/diary/write?date=${ds}`);
      }
    } catch {
      navigate(`/diary/write?date=${ds}`);
    }
  };

  return (
    <Layout>
      <CalendarWrapper>
        <h1 style={{ fontSize: 24, textAlign: "center", marginBottom: 20 }}>
          나의 일기장
        </h1>

        <StyledCalendar
          onChange={handleDateChange}
          value={value}
        />

        <InfoBox>
          <div style={{ fontSize: 16, marginBottom: 8 }}>
            🌤️ 오늘의 날씨: {weather ?? "불러오는 중..."}
          </div>
          <div>✏️ 오늘 일기 작성 현황을 확인해 보세요!</div>
        </InfoBox>
      </CalendarWrapper>
    </Layout>
  );
}
