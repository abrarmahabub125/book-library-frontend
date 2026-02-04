import BookCard from "./BookCard";
const LatestBookSection = ({ books }) => {
  const latestBooksArray = books
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);
  return (
    <div className="my-20 w-full max-w-7xl px-4">
      <div className="mx-auto max-w-2xl lg:max-w-4xl">
        <h1 className="text-primary text-center text-2xl font-semibold md:text-3xl xl:text-4xl">
          Latest arrivals
        </h1>
        <p className="text-secondary mt-3 text-center text-sm md:text-base lg:text-lg">
          Explore the newest books added to our collection. From bestselling
          novels to insightful non-fiction, there’s something for every reader.
          Start discovering what’s new on our shelves.
        </p>
      </div>
      {/* latest book section  */}
      <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-6 xl:grid-cols-4">
        {latestBooksArray.map((book, idx) => {
          return <BookCard key={idx} book={book} />;
        })}
      </div>
    </div>
  );
};

export default LatestBookSection;
