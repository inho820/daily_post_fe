import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";
import { FaHome, FaUser, FaBook } from "react-icons/fa"; // 아이콘 추가

const Nav = styled.nav`
  position: fixed;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 60px;
  background: #4f46e5;
  display: flex;
  justify-content: space-around;
  align-items: center;
  z-index: 10;
`;

const NavItem = styled(Link)`
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-size: 12px;
  text-decoration: none;

  &.active {
    color: #ffe600; /* 활성화된 메뉴 색상 */
  }
`;

function Navbar() {
  const location = useLocation();

  return (
    <Nav>
      <NavItem to="/main" className={location.pathname.startsWith("/main") ? "active" : ""}>
        <FaHome size={20} />
        홈
      </NavItem>
      <NavItem to="/others" className={location.pathname.startsWith("/others") ? "active" : ""}>
        <FaBook size={20} />
        다른 일기
      </NavItem>
      <NavItem to="/mypage" className={location.pathname.startsWith("/mypage") ? "active" : ""}>
        <FaUser size={20} />
        마이페이지
      </NavItem>
    </Nav>
  );
}

export default Navbar;
