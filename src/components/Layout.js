import styled from "styled-components";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";

const Wrapper = styled.div`
  max-width: 480px; /* 📱 모바일 최적화 사이즈로 수정 */
  margin: 0 auto;
  padding: 20px;
`;

function Layout({ children }) {
  const location = useLocation();

  // 로그인, 회원가입 페이지에서는 Navbar 숨기기
  const hideNavbar = location.pathname === "/login" || location.pathname === "/register";

  return (
    <>
      {!hideNavbar && <Navbar />}
      <Wrapper>{children}</Wrapper>
    </>
  );
}

export default Layout;
