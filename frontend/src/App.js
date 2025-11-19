import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import MemberPage from "./pages/MemberPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/member/:id" element={<MemberPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
