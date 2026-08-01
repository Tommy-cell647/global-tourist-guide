import { Suspense } from "react";
import { AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes.jsx";
import ErrorBoundary from "./components/common/ErrorBoundary.jsx";
import LoadingScreen from "./components/common/LoadingScreen.jsx";

export default function App() {
  const location = useLocation();

  return (
    <ErrorBoundary>
      <Suspense fallback={<LoadingScreen />}>
        <AnimatePresence mode="wait">
          <AppRoutes location={location} />
        </AnimatePresence>
      </Suspense>
    </ErrorBoundary>
  );
}
