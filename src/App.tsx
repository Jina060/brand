import Home from "./pages/home";
import Product from "./pages/product";
import { Routes, Route, BrowserRouter } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Product" element={<Product/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
