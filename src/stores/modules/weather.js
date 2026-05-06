import { createAction, handleActions } from 'redux-actions';
import { pender } from 'redux-pender';
import * as weatherAPI from '../../api/weather';

const GET_WEATHER = 'GET_WEATHER';

export const getWeather = createAction(GET_WEATHER, weatherAPI.getWeatherAPI);

const initialState = {
    weather: null,
}

export default handleActions(
    {
        ...pender({
            type: 'GET_WEATHER',
            onSuccess: (state, { payload }) => ({
                ...state,
                weather: payload.data.data.weather,
            }),
            onFailure: (state, { payload }) => ({
                ...state,
                weather: null,
            }),
        }),
    },
    initialState,
);

