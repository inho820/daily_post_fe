import modules from "./modules";
import { thunk } from 'redux-thunk'
import penderMiddleware from "redux-pender";
import { createStore, applyMiddleware, compose } from "redux";

// const composeEnhancer = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;

export default function configureStore() {
    const store = createStore(
        modules,
        // composeEnhancer(applyMiddleware(thunk, penderMiddleware()))
        applyMiddleware(thunk, penderMiddleware())
    );

    return store;
}
