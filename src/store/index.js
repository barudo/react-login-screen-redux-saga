import { applyMiddleware, createStore } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { loginReducer } from './reducer.js';
import { rootSaga } from './sagas.js';

const sagaMiddleware = createSagaMiddleware();

export const store = createStore(loginReducer, applyMiddleware(sagaMiddleware));

sagaMiddleware.run(rootSaga);
