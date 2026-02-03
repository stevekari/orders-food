import { Outlet } from "react-router-dom";
import TopBar from "./components/Navbar/TopBar";
import Footer from "./components/Footer/Footer";

export default function MainLayout() {
  return (
    <>
      <TopBar />
      <Outlet />
      <Footer />
    </>
  );
}
