// src/lib/api/auth.js
import { client } from '../lib/client';

export const registerAPI = ({ email, password, address, birth }) =>
  client.post('/auth/register', { email, password, address, birth });

export const loginAPI = ({ email, password }) =>
  client.post('/auth/login', { email, password });

export const meAPI = () =>
  client.get('/auth/me');
