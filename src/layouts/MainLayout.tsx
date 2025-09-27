import { Outlet } from "react-router-dom";
import Drawer from "../Components/Drawer/Drawer";
import Footer from "../Components/Footer/Footer";
import ScrollToTopButton from "../Components/ScrollToTopButton/ScrollToTopButton";

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Drawer />
      <main className="flex-grow">
        <Outlet /> {/* where child pages render */}
      </main>
      <ScrollToTopButton />
      <Footer />
    </div>
  );
}
