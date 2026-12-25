import { Routes, Route, Navigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";

import AuthPage from "./pages/AuthPage/AuthPage.jsx";
import HomePage from "./pages/HomePage/HomePage.jsx";
import ReportsPage from "./pages/ReportsPage/ReportsPage.jsx";

import { selectIsLoggedIn } from "./redux/selectors/authSelectors.js";

import { fetchCurrencyRates } from "./services/currencyApi";

import {
  setRates,
  setRatesLoading,
  setRatesError,
} from "./redux/slices/currencySlice";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    const loadRates = async () => {
      dispatch(setRatesLoading(true));

      try {
        const data = await fetchCurrencyRates();

        dispatch(setRates(data));
      } catch (error) {
        dispatch(setRatesError(error.message));
        dispatch(setRatesLoading(false));
      }
    };

    loadRates();
  }, [dispatch]);

  const isLoggedIn = useSelector(selectIsLoggedIn);

  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        pauseOnHover
        theme="light"
      />

      <Routes>
        <Route
          path="/"
          element={isLoggedIn ? <Navigate to="/home" replace /> : <AuthPage />}
        />

        <Route
          path="/home"
          element={isLoggedIn ? <HomePage /> : <Navigate to="/" replace />}
        />

        <Route
          path="/reports"
          element={isLoggedIn ? <ReportsPage /> : <Navigate to="/" replace />}
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
