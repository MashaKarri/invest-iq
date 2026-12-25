import ReactDOM from "react-dom/client";
import App from "./App";

import { Provider } from "react-redux";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { store } from "./redux/store";

import { BrowserRouter } from "react-router-dom";

import GlobalStyle from "./styles/GlobalStyle";

import TranslateInitializer from "./translations/TranslateInitializer";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <GoogleOAuthProvider clientId="147507843036-pebovn4j2nku0d6me429f2qpgaviqhsb.apps.googleusercontent.com">
    <Provider store={store}>
      <BrowserRouter basename="/invest-iq">
        <GlobalStyle />
        <TranslateInitializer />
        <App />
      </BrowserRouter>
    </Provider>
  </GoogleOAuthProvider>,
);
