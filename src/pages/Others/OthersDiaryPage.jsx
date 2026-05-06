// src/pages/Others/OthersDiaryPage.jsx
import React, { useState, useEffect, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Layout           from "../../components/Layout";
import styled           from "styled-components";
import { getDiariesAPI } from "../../api/diary";
import { toast }        from "react-toastify";

import { Mood } from '../../utils/mood';

const ListWrapper = styled.div`
  max-width: 375px;
  margin: 0 auto;
  padding: 20px;
  padding-top: 80px;
  padding-bottom: 100px;
  overflow-y: auto;
`;

const SearchWrapper = styled.div`
  position: fixed; top: 0; left: 0; right: 0;
  background-color: white;
  padding: 10px 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  z-index: 100;
  display: flex; align-items: center;
`;

const SearchInput = styled.input`
  flex: 1;
  padding: 8px;
  font-size: 14px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
`;

const SearchButton = styled.button`
  padding: 8px 16px;
  background-color: #4f46e5;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  margin-left: 10px;
`;

const DiaryCard = styled.div`
  background-color: #f9fafb;
  border-radius: 10px;
  padding: 16px;
  margin-bottom: 16px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.08);
  cursor: pointer;
  transition: transform 0.2s;
  &:hover { transform: translateY(-2px); }
`;

const Title   = styled.div`
  font-size: 16px; font-weight: bold; color: #374151;
  overflow: hidden; white-space: nowrap; text-overflow: ellipsis;
`;
const InfoText = styled.div`
  font-size: 12px; color: #9ca3af; margin-bottom: 8px;
`;

function OtherDiaryListPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [diaries, setDiaries] = useState([]);
  const [page, setPage]       = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [loading, setLoading] = useState(false);

  const observer = useRef();
  const lastDiaryRef = useCallback(node => {
    if (loading) return;
    if (observer.current) observer.current.disconnect();
    observer.current = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && hasMore) {
        setPage(prev => prev + 1);
      }
    });
    if (node) observer.current.observe(node);
  }, [loading, hasMore]);

  // 검색어나 페이지가 바뀔 때마다 API 호출
  useEffect(() => {
    const fetchList = async () => {
      setLoading(true);
      try {
        const { data } = await getDiariesAPI({ page, limit: 10, searchTerm: searchQuery });
        const diaries = data.data;
        setDiaries(prev => page === 1 ? diaries : [...prev, ...diaries]);
        setHasMore(diaries.length === 10);
      } catch (err) {
        console.error(err);
        toast.error("다른 사람의 일기를 불러오지 못했습니다.");
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, [page, searchQuery]);

  const onSearch = () => {
    setPage(1);
  };

  const onClickCard = id => {
    navigate(`/diary/${id}`);
  };

  return (
    <Layout>
      <SearchWrapper>
        <SearchInput
          type="text"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          placeholder="제목 또는 주소로 검색"
        />
        <SearchButton onClick={onSearch}>검색</SearchButton>
      </SearchWrapper>

      <ListWrapper>
        {diaries.map((d, idx) => {
          const isLast = diaries.length === idx + 1;
          return (
            <DiaryCard
              key={d.id}
              ref={isLast ? lastDiaryRef : null}
              onClick={() => onClickCard(d.id)}
            >
              <Title>{d.title}</Title>
              <div style={{ fontSize: '20px' }}>{Mood[d.mood]}</div>
              <InfoText>📍 {d.location}</InfoText>
              <InfoText>🗓️ {new Date(d.createdAt).toLocaleDateString()}</InfoText>
            </DiaryCard>
          );
        })}
        {loading && <div>Loading...</div>}
      </ListWrapper>
    </Layout>
  );
}

export default OtherDiaryListPage;
