import { createGlobalStyle } from "styled-components";
import 'react-toastify/dist/ReactToastify.css'; // Toast 기본 CSS 먼저 import

const GlobalStyle = createGlobalStyle`
  /* Reset */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body, html, #root {
    height: 100%;
    font-family: 'Noto Sans KR', sans-serif;
    background: #ffffff;
  }

  a {
    text-decoration: none;
    color: inherit;
  }

  /* Toast 커스텀 */
  .Toastify__toast {
    border-radius: 8px;
    font-family: 'Noto Sans KR', sans-serif;
    font-size: 14px;
    text-align: center;
  }

  .Toastify__toast-body {
    font-family: 'Noto Sans KR', sans-serif;
    font-size: 14px;
    color: #ffffff;
  }

  .Toastify__toast--success {
    background-color: #4f46e5; /* 앱 보라색으로 통일 */
  }
`;

export default GlobalStyle;
