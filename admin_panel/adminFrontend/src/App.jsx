import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import SignIn from "./components/adminSignIn/SignIn";
import HomePage from "./components/adminHome/HomePage";
import AdminUsers from "./components/adminUsers/AdminUsers";

function App() {
  return (
    <BrowserRouter>
    <MainLayout>
      <Routes>
        <Route path="/" element={<SignIn />} />
        <Route path="/admin/home" element={<HomePage />} />
        <Route path="/admin/users" element={<AdminUsers />} />
      </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
