import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import { Outlet } from "react-router-dom";
 

const MainLayout = ({ username, onLogout }) => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar username={username} onLogout={onLogout} />

      <div className="flex-1">
        <Outlet />
      </div>

      <Footer />
    </div>
  );
};

export default MainLayout;
