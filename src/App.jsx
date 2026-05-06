import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { onAuthStateChange } from "./firebase";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import ExpenseTracker from "./ExpenseTracker";  // rename existing App content to this component
import SalaryGenerator from "./components/SalaryGenerator";
import DevelopmentLab from "./components/DevelopmentLab";

// Protected Route wrapper
function ProtectedRoute({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChange((user) => {
      setUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  if (loading) return <div className="p-8 text-center">Loading...</div>;
  return user ? children : <Navigate to="/login" />;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route
          path="/"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/expense-tracker"
          element={
            <ProtectedRoute>
              <ExpenseTracker />
            </ProtectedRoute>
          }
        />
        <Route
          path="/salary-generator"
          element={
            <ProtectedRoute>
              <SalaryGenerator />
            </ProtectedRoute>
          }
        />
        <Route
          path="/development"
          element={
            <ProtectedRoute>
              <DevelopmentLab />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;