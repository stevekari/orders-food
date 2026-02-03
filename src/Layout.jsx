import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
import Items from "./components/Items/Items";
import TopBar from "./components/Navbar/TopBar";

export default function Layout() {
  return (
    <>
      <Navbar />

      <Items />
      <Outlet />
      <Footer />
    </>
  );
}
