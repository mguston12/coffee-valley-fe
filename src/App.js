import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import Distributors from "./pages/Distributors";
import DistributorForm from "./pages/DistributorForm";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/catalog" element={<Catalog />} />
        <Route path="/distributors" element={<Distributors />} />
        <Route path="/distributors/add" element={<DistributorForm />} />
        <Route path="/distributors/add/:id" element={<DistributorForm />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
