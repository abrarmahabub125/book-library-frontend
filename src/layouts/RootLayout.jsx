import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { useNavigation } from "react-router";
import Loader from "../components/Loader";

const RootLayout = () => {
  const navigation = useNavigation();

  if (navigation.state === "loading") return <Loader />;

  return (
    <div>
      <div>
        <Header />
      </div>
      <div className="bg-main">
        <Outlet />
      </div>
      <div>
        <Footer />
      </div>
    </div>
  );
};

export default RootLayout;
