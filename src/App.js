import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import MainPage from "./components/MainPage";
import Stamp from "./components/Stamp";
import DreamManPopupStore from "./components/details/DreamManPopupStore";
import Sky from "./components/details/Sky";
import Market from "./components/details/Market";
import Basement from "./components/details/Basement";
import QrScan from "./components/QrScan";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/stamp" element={<Stamp />} />
        <Route path="/dream" element={<DreamManPopupStore />} />
        <Route path="/sky" element={<Sky />} />
        <Route path="/market" element={<Market />} />
        <Route path="/basement" element={<Basement />} />
        <Route path="/qr" element={<QrScan />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
