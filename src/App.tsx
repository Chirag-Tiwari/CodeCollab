import { useState } from "react";
import "./App.css";
import "./assets/styles/global.css";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./store";
import AppRoutes from "./routes/AppRoutes";
import Toast from "./components/common/Toast";
import Dashboard from "./pages/Dashboard";
import Editor from "./pages/Editor";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppRoutes />
        <Toast />
        {/* <Editor /> */}
      </BrowserRouter>
    </Provider>
  );
}

export default App;
