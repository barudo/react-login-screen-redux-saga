import { all, call, takeLatest } from 'redux-saga/effects';
import { LOGIN_REQUEST } from './actions.js';

function* handleLogin(action) {
  yield call([console, 'log'], 'Dados preenchidos no login:', action.payload);
}

export function* rootSaga() {
  yield all([takeLatest(LOGIN_REQUEST, handleLogin)]);
}
