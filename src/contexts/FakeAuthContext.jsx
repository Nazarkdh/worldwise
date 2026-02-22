import { createContext, useContext, useReducer } from "react";

const FakeAuth = createContext();

const initialState = {
  user: null,
  isAuthenticated: false,
  isCredintialsWrong: false,
};
function reducer(state, action) {
  switch (action.type) {
    case "loginFailed":
      return { ...state, isCredintialsWrong: true };
    case "login":
      return {
        ...state,
        user: action.payload,
        isAuthenticated: true,
        isCredintialsWrong: false,
      };
    case "logout":
      return {
        ...state,
        user: null,
        isAuthenticated: false,
        isCredintialsWrong: false,
      };
    default:
      throw new Error("unknown action");
  }
}

const FAKE_USER = {
  name: "Jack",
  email: "jack@example.com",
  password: "qwerty",
  avatar: "https://i.pravatar.cc/100?u=zz",
};
function AuthProvider({ children }) {
  const [{ user, isAuthenticated, isCredintialsWrong }, dispatch] = useReducer(
    reducer,
    initialState,
  );
  function login(email, password) {
    if (email === FAKE_USER.email && password === FAKE_USER.password)
      dispatch({ type: "login", payload: FAKE_USER });
    else {
      dispatch({ type: "loginFailed" });
    }
  }
  function logout() {
    dispatch({ type: "logout" });
  }
  return (
    <FakeAuth.Provider
      value={{ login, logout, user, isAuthenticated, isCredintialsWrong }}
    >
      {children}
    </FakeAuth.Provider>
  );
}

function useAuth() {
  const context = useContext(FakeAuth);
  if (context === undefined)
    throw new Error("context is used outside of AuthProver");
  return context;
}

export { useAuth, AuthProvider };
