import AllBooksCard from "../components/AllBooksCard";
import { useNavigation } from "react-router";
import Loader from "../components/Loader";

const AllBooksPage = () => {
  const navigation = useNavigation();
  if (navigation.state === "loading") return <Loader />;

  return (
    <div className="flex min-h-screen justify-center py-14 lg:py-16">
      <AllBooksCard />
    </div>
  );
};

export default AllBooksPage;
