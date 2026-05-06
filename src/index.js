import React from 'react';
import ReactDOM from 'react-dom/client';
import "./reset.css";
import App from './App';
import reportWebVitals from './reportWebVitals';
import { CookiesProvider } from "react-cookie";
import { Provider } from "react-redux";
import configureStore from "./stores/configureStore";
import GlobalStyle from "./styles/GlobalStyle"; // ✅ 추가
import { ToastContainer } from "react-toastify";

const store = configureStore();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <Provider store={store}>
    <CookiesProvider>
      <>
        <GlobalStyle />
        <App />
        <ToastContainer 
          position="top-center"
          autoClose={2000}
          hideProgressBar
          newestOnTop
          closeOnClick
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        />
      </>
    </CookiesProvider>
  </Provider>
);

reportWebVitals();
