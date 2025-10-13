import { BrowserRouter, Route, Routes } from "react-router-dom";
import Text from "./components/text.jsx";
import HomePage from "./pages/homePage.jsx";
import LoginPage from "./pages/loginPage.jsx";
import RegisterPage from "./pages/registerPage.jsx";


function App() {
  return (
    <BrowserRouter>
      <div className="w-full h-screen bg-primary text-secondary ">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/text" element={<Text />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;