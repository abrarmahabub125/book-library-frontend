import { useLoaderData } from "react-router";
import Banner from "../components/Banner";
import LatestBookSection from "../components/LatestBookSection";
import FeaturesBook from "../components/FeaturesBook";
import AboutSection from "../components/AboutSection";

const HomePage = () => {
  const books = useLoaderData();

  return (
    <div className="bg-main pt-12 lg:pt-18">
      <Banner />
      {/* latest books section  */}
      <div className="flex justify-center">
        <LatestBookSection books={books} />
      </div>

      {/* Highlight feature book section start */}
      <div className="flex justify-center">
        <FeaturesBook books={books} />
      </div>

      <div>
        <AboutSection />
      </div>
    </div>
  );
};

export default HomePage;
