import { Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Explore from "../pages/Explore";
import RentCars from "../pages/RentCars";
import SaleYourCar from "../pages/SaleYourCar";
import Detail from "../pages/Detail";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/home" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/rent-cars" element={<RentCars />} />
      <Route path="/sale-your-car" element={<SaleYourCar />} />
      <Route path="/detail/:id" element={<Detail />} />
    </Routes>
  );
};

export default AppRoutes;
