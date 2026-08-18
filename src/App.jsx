import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Form from "./Form";
import HomePage from "./HomePage";
import ProtectedRoute from "./ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Login / Register */}
        <Route path="/" element={<Form />} />

        {/* Home page — only reachable once logged in */}
        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <HomePage />
            </ProtectedRoute>
          }
        />

        {/* Fallback: unknown routes go back to login */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
