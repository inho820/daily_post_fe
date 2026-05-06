// src/modules/auth.js
import { createAction, handleActions } from 'redux-actions';
import { pender } from 'redux-pender';
import * as authAPI from '../../api/auth';

// 액션 타입
const INITIALIZE = 'auth/INITIALIZE';
const CHANGE_FIELD = 'auth/CHANGE_FIELD';
const REGISTER = 'auth/REGISTER';
const LOGIN = 'auth/LOGIN';
const ME = 'auth/ME';

// 액션 생성자
export const initialize = createAction(INITIALIZE);
export const changeField = createAction(
   CHANGE_FIELD,
   ({ form, key, value }) => ({ form, key, value }),
);
export const register = createAction(REGISTER, authAPI.registerAPI);
export const login = createAction(LOGIN, authAPI.loginAPI);
export const me = createAction(ME, authAPI.meAPI);

const initialState = {
  registerForm: { email: '', password: '', passwordConfirm: '', address: '', birth: '' },
  loginForm: { email: '', password: '' },
  auth: null,
  authError: null,
  user: null,
};

export default handleActions(
  {
    [INITIALIZE]: () => initialState,
    [CHANGE_FIELD]: (state, { payload: { form, key, value } }) => ({
     ...state,
     [form]: {
       ...state[form],
       [key]: value,
     },
   }),
    ...pender({
      type: REGISTER,
      onSuccess: (state, { payload }) => ({ ...state, auth: payload }),
      onFailure: (state, { payload }) => ({ ...state, authError: payload }),
    }),
    ...pender({
      type: LOGIN,
      onSuccess: (state, { payload }) => {
        const { accessToken, refreshToken } = payload.data.data;
        console.log('payload', payload);
        console.log('accessToken', accessToken);
        console.log('refreshToken', refreshToken);
        localStorage.setItem('accessToken', accessToken);
        localStorage.setItem('refreshToken', refreshToken);
        return { ...state, auth: payload, authError: null };
      },
      onFailure: (state, { payload }) => ({ ...state, authError: payload }),
    }),
    ...pender({
      type: ME,
      onSuccess: (state, { payload }) => ({ ...state, user: payload.data.data }),
      onFailure: state => ({ ...state, user: null }),
    }),
  },
  initialState,
);
