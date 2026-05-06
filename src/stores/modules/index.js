import { combineReducers } from "redux";
import { penderReducer as pender } from "redux-pender";

// import common from "./common";
import auth from "./auth";
import diary from "./diary";
import weather from './weather';

//-----------------------리덕스 기본 설정----------------------//
export default combineReducers({
    auth,
    diary,
    weather,
    pender,
});
