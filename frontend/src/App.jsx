import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import DashboardRouter from "./pages/DashboardRouter.jsx";
import Upload from "./pages/Upload.jsx";
import Results from "./pages/Results.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Login Page */}
        <Route path="/" element={<Login />} />

        <Route path="/register" element={<Register />} />

        {/* Role Based Dashboard */}
        <Route path="/dashboard" element={<DashboardRouter />} />

        {/* Upload Page */}
        <Route path="/upload" element={<Upload />} />

        <Route path="/results" element={<Results />} />




      </Routes>
    </BrowserRouter>
  );
}

export default App;