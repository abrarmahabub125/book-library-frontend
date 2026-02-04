import { Link, useLoaderData } from "react-router";
import { Star } from "lucide-react";

const AllBooksCard = () => {
  const books = useLoaderData();

  if (books.length === 0) {
    return (
      <div className="mt-12 w-full max-w-7xl">
        <p className="text-primary mt-12 text-center text-sm lg:text-base">
          No books found in the library.
        </p>
      </div>
    );
  }
  return (
    <div className="mt-12 w-full max-w-7xl">
      <div>
        {/* book details  */}
        <div className="overflow-x-scroll lg:overflow-auto">
          <table className="w-full">
            <thead className="bg-brand/10 rounded-md">
              <tr className="rounded-md">
                <th className="text-brand px-6 py-2 text-left font-medium">
                  Cover Photo
                </th>
                <th className="text-brand px-6 py-2 text-left font-medium">
                  Title
                </th>
                <th className="text-brand px-6 py-2 text-left font-medium">
                  Author
                </th>
                <th className="text-brand px-6 py-2 text-left font-medium">
                  Ratings
                </th>
                <th className="text-brand px-6 py-2 text-center font-medium">
                  View
                </th>
              </tr>
            </thead>
            <tbody>
              {books.map((book, idx) => {
                return (
                  <tr key={idx}>
                    <td className="border-secondaryBg border-t border-b px-6 py-4">
                      <img
                        className="w-24 rounded-lg transition-all hover:scale-105"
                        src={book.imageLink}
                        alt={book.title}
                      />
                    </td>
                    <td className="border-secondaryBg text-primary border-t border-b px-6 py-4 text-sm font-medium md:text-base xl:text-lg">
                      {book.title}
                    </td>
                    <td className="border-secondaryBg text-primary border-t border-b px-6 py-4 text-sm lg:text-base">
                      {book.author}
                    </td>
                    <td className="border-secondaryBg h-full border-t border-b px-6 py-4">
                      <div className="text-primary flex items-center justify-center gap-1.5 text-sm lg:text-base">
                        <Star className="size-5 fill-amber-500 text-amber-500" />
                        {book.rating}
                      </div>
                    </td>
                    <td className="border-secondaryBg border-t border-b px-6 py-4 text-center">
                      <Link
                        to={`/book-details/${book.id}`}
                        className="bg-brand inline-block cursor-pointer rounded-lg px-5 py-2 text-center font-medium whitespace-nowrap text-white opacity-90 outline-0 transition-all hover:opacity-100 active:scale-95"
                      >
                        View Details
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AllBooksCard;
