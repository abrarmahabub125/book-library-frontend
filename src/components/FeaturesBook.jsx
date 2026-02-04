import { Link } from "react-router";

const FeaturesBook = ({ books }) => {
  const [featureBook] = books.sort().slice(0, 1);

  return (
    <div className="my-20 w-full max-w-7xl px-4">
      <div className="mx-auto max-w-2xl lg:max-w-4xl">
        <h1 className="text-primary text-center text-2xl font-semibold md:text-3xl xl:text-4xl">
          Book of the Week
        </h1>
        <p className="text-secondary mt-3 text-center text-sm md:text-base lg:text-lg">
          Explore the stories and knowledge readers are loving this week. From
          page-turning novels to insightful non-fiction, there's something for
          every kind of reader.
        </p>
      </div>

      <div className="mt-14 flex flex-col items-center gap-8 md:flex-row">
        <div className="aspect-[3/4.5] w-full max-w-sm overflow-hidden rounded-lg">
          <img
            className="h-full w-full object-cover transition duration-300 ease-in-out hover:scale-105"
            src={featureBook.imageLink}
            alt={featureBook.title}
          />
        </div>
        <div>
          <h1 className="text-primary text-3xl font-semibold">
            {featureBook.title}
          </h1>
          <p className="text-secondary mt-8 text-sm md:text-base xl:text-lg">
            {featureBook.about}
          </p>
          <div className="mt-8">
            <table className="w-full lg:w-fit">
              <tbody>
                <tr className="border-secondaryBg border-t border-b">
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    Author
                  </td>
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    {featureBook.author}
                  </td>
                </tr>
                <tr className="border-secondaryBg border-t border-b">
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    Country
                  </td>
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    {featureBook.country}
                  </td>
                </tr>
                <tr className="border-secondaryBg border-t border-b">
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    Language
                  </td>
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    {featureBook.language}
                  </td>
                </tr>
                <tr className="border-secondaryBg border-t border-b">
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    Pages
                  </td>
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    {featureBook.pages}
                  </td>
                </tr>
                <tr className="border-secondaryBg border-t border-b">
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    Rating
                  </td>
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    {featureBook.rating}
                  </td>
                </tr>
                <tr className="border-secondaryBg border-t border-b">
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    Year
                  </td>
                  <td className="text-secondary px-8 py-2 text-sm md:text-base xl:text-lg">
                    {featureBook.year}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <Link
            to={`book-details/${featureBook.id}`}
            className="bg-brand mt-8 inline-block w-full cursor-pointer rounded-lg py-2 text-center font-medium text-white opacity-90 outline-0 transition-all hover:opacity-100 active:scale-95 lg:w-2xs"
          >
            Read Now
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FeaturesBook;
