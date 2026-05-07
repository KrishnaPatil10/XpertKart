import { Outlet } from "react-router-dom";
import Header from "../Header/Header";
import Footer from "../Footer/Footer";

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg bg-white">
      <Header />

      <main className="flex-1 w-full">
        <div className="mx-auto max-w-8xl px-4 sm:px-6 lg:px-8 py-6">
          <Outlet />
        </div>
      </main>

      <Footer />
    </div>
  );
}
