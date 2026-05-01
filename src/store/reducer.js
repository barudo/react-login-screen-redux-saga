const initialState = {
  lastLoginAttempt: null,
};

export function loginReducer(state = initialState, action) {
  switch (action.type) {
    case 'LOGIN_REQUEST':
      return {
        ...state,
        lastLoginAttempt: action.payload,
      };
    default:
      return state;
  }
}
