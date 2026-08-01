import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
import PublicLayout from "../layouts/PublicLayout";
import AppLayout from "../layouts/AppLayout";

const Landing = lazy(() => import("../pages/Landing"));
const AuthPage = lazy(() => import("../pages/AuthPage"));
const Dashboard = lazy(() => import("../pages/Dashboard"));
const Explore = lazy(() => import("../pages/Explore"));
const Continents = lazy(() => import("../pages/Continents"));
const CountryDetails = lazy(() => import("../pages/CountryDetails"));
const Planner = lazy(() => import("../pages/Planner"));
const Compare = lazy(() => import("../pages/Compare"));
const Favourites = lazy(() => import("../pages/Favourites"));
const Profile = lazy(() => import("../pages/Profile"));
const NotFound = lazy(() => import("../pages/NotFound"));

export default function AppRoutes({ location }) {
  return (
    <Routes location={location} key={location.pathname}>
      <Route element={<PublicLayout />}>
        <Route index element={<Landing />} />
        <Route path="login" element={<AuthPage mode="login" />} />
        <Route path="register" element={<AuthPage mode="register" />} />
        <Route path="forgot-password" element={<AuthPage mode="forgot" />} />
        <Route path="verification" element={<AuthPage mode="verification" />} />
      </Route>
      <Route element={<AppLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="explore" element={<Explore />} />
        <Route path="continents" element={<Continents />} />
        <Route path="countries/:countryId" element={<CountryDetails />} />
        <Route path="planner" element={<Planner />} />
        <Route path="compare" element={<Compare />} />
        <Route path="favourites" element={<Favourites />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
