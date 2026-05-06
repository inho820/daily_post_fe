// src/stores/modules/diary.js

import { createAction, handleActions } from "redux-actions";
import { pender }                      from "redux-pender";
import * as diaryAPI                   from "../../api/diary";

// 액션 타입
const INITIALIZE   = "diary/INITIALIZE";
const CHANGE_FIELD = "diary/CHANGE_FIELD";
const WRITE        = "diary/WRITE";
const GET_ONE      = "diary/GET_ONE";
const UPDATE       = "diary/UPDATE";
const REMOVE       = "diary/REMOVE";
const LIST         = "diary/LIST";

// 액션 생성자
export const initialize   = createAction(INITIALIZE);
export const changeField  = createAction(
  CHANGE_FIELD,
  ({ form, key, value }) => ({ form, key, value }),
);
export const writeDiary   = createAction(WRITE, diaryAPI.createDiaryAPI);
export const getDiary     = createAction(GET_ONE, diaryAPI.getDiaryAPI);
export const updateDiary  = createAction(UPDATE, diaryAPI.updateDiaryAPI);
export const removeDiary  = createAction(REMOVE, diaryAPI.deleteDiaryAPI);
export const listDiaries  = createAction(LIST, diaryAPI.getDiariesAPI);

const initialState = {
  writeForm: {
    title: "", location: "", content: "", isPublic: true
  },
  diary: null,
  diaryError: null,
  diaries: [],
  listError: null,
};

// 리듀서
export default handleActions(
  {
    [INITIALIZE]: () => initialState,
    [CHANGE_FIELD]: (state, { payload: { form, key, value } }) => ({
      ...state,
      [form]: { ...state[form], [key]: value },
    }),

    ...pender({
      type: WRITE,
      onSuccess: (state, { payload }) => ({
        ...state,
        diary: payload.data,
        diaryError: null,
      }),
      onFailure: (state, { payload }) => ({
        ...state,
        diaryError: payload,
      }),
    }),

    ...pender({
      type: GET_ONE,
      onSuccess: (state, { payload }) => ({
        ...state,
        diary: payload.data,
        diaryError: null,
      }),
      onFailure: (state, { payload }) => ({
        ...state,
        diaryError: payload,
      }),
    }),

    ...pender({
      type: UPDATE,
      onSuccess: (state, { payload }) => ({
        ...state,
        diary: payload.data,
        diaryError: null,
      }),
      onFailure: (state, { payload }) => ({
        ...state,
        diaryError: payload,
      }),
    }),

    ...pender({
      type: REMOVE,
      onSuccess: state => ({
        ...state,
        diary: null,
      }),
      onFailure: (state, { payload }) => ({
        ...state,
        diaryError: payload,
      }),
    }),

    ...pender({
      type: LIST,
      onSuccess: (state, { payload }) => ({
        ...state,
        diaries: payload.data,
        listError: null,
      }),
      onFailure: (state, { payload }) => ({
        ...state,
        listError: payload,
      }),
    }),
  },
  initialState
);
