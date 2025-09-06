import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navii from "./pages/Navii";
import Productdetails from "./pages/Productdetails";

const App = () => {
  return (
    <BrowserRouter>
      <Navii />
      <Routes>
        {/* Home Page */}
        <Route path="/" element={<Home />} />
        <Route path="/search" element={<Home />} />

        {/* Product Details Page */}
        <Route path="/products/:id" element={<Productdetails />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
