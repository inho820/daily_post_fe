// src/api/user.js
import { client } from "../lib/client";

// 현재 로그인한 사용자 정보 조회
export const getProfileAPI = () => client.get("/auth/me");

// 내 정보 수정 (이메일 변경 불가)
export const updateProfileAPI = ({ address, oldPassword, newPassword }) =>
  client.patch("/users/me", { address, oldPassword, newPassword });
