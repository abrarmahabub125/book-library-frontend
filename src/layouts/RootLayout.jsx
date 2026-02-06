import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Loader from "../components/Loader";
import { Suspense } from "react";
import ScrollToTop from "../components/ScrollToTop";

const RootLayout = () => {
  return (
    <div>
      <div>
        <Header />
      </div>
      <div className="bg-main">
        <Suspense fallback={<Loader />}>
          <ScrollToTop />
          <Outlet />
        </Suspense>
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default RootLayout;
