import { Toaster } from "react-hot-toast";
import { Route, Routes, useLocation } from "react-router-dom";
import Footer from "./components/layout/Footer";
import Navbar from "./components/layout/Navbar";
import AboutPage from "./pages/AboutPage";
import DashboardPage from "./pages/DashboardPage";
import ErrorPage from "./pages/ErrorPage";
import LandingPage from "./pages/LandingPage";
import LinksPage from "./pages/LinksPage";
import LoginPage from "./pages/LoginPage";
import OAuth2RedirectHandler from "./pages/OAuth2RedirectHandler";
import RegisterPage from "./pages/RegisterPage";
import ShortenUrlPage from "./pages/ShortenUrlPage";
import PrivateRoute from "./PrivateRoute";

const AppRouter = () => {
  const { pathname } = useLocation();
  const hideHeaderFooter = pathname.startsWith("/linklet/");

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      {!hideHeaderFooter && <Navbar />}
      <Toaster
        position="bottom-center"
        toastOptions={{
          style: {
            background: "#0F172A",
            color: "#FFFFFF",
            fontSize: "13px",
            borderRadius: "10px",
          },
        }}
      />
      <main className="flex-1 flex flex-col">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/linklet/:url" element={<ShortenUrlPage />} />

          <Route
            path="/register"
            element={
              <PrivateRoute publicPage={true}>
                <RegisterPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/login"
            element={
              <PrivateRoute publicPage={true}>
                <LoginPage />
              </PrivateRoute>
            }
          />
          <Route path="/oauth2/redirect" element={<OAuth2RedirectHandler />} />

          <Route
            path="/dashboard"
            element={
              <PrivateRoute publicPage={false}>
                <DashboardPage />
              </PrivateRoute>
            }
          />
          <Route
            path="/links"
            element={
              <PrivateRoute publicPage={false}>
                <LinksPage />
              </PrivateRoute>
            }
          />
          <Route path="/error" element={<ErrorPage />} />
          <Route
            path="*"
            element={
              <ErrorPage message="We could not find the page you are looking for." />
            }
          />
        </Routes>
      </main>
      {!hideHeaderFooter && <Footer />}
    </div>
  );
};

export default AppRouter;

export const SubDomainRouter = () => {
  return (
    <Routes>
      <Route path="/:url" element={<ShortenUrlPage />} />
    </Routes>
  );
};
