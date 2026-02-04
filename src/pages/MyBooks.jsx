import { useEffect, useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { Star } from "lucide-react";
import ConfirmDeleteModal from "../components/ConfirmDeleteModal";
import { toast } from "react-toastify";
import { useNavigation } from "react-router";
import Loader from "../components/Loader";
import { Link } from "react-router";

const MyBooks = () => {
  const { user } = useAuth();
  const [data, setData] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteBook, setDeleteBook] = useState({});

  const navigation = useNavigation();

  useEffect(() => {
    async function getData() {
      const response = await fetch(
        `https://json-server-backend-wiw7.onrender.com/books?userId=${user.id}`,
      );
      const data = await response.json();
      setData(data);
    }

    getData();
  }, [user.id, deleteBook]);

  const closeModal = () => {
    setIsModalOpen(false);
  };

  const showModal = (book) => {
    setIsModalOpen(true);
    setDeleteBook(book);
  };

  const handelDelete = async () => {
    try {
      const res = await fetch(
        `https://json-server-backend-wiw7.onrender.com/books/${deleteBook.id}`,
        {
          method: "DELETE",
        },
      );

      if (!res.ok) {
        throw new Error("Failed to delete");
      }

      setDeleteBook({});
      toast.success("Book deleted successfully");
    } catch (error) {
      console.error("Error deleting book:", error);
    }

    setIsModalOpen(false);
  };

  if (navigation.state === "loading") return <Loader />;

  if (data.length === 0)
    return (
      <div className="min-h-screen py-24">
        <p className="text-secondary text-center text-sm lg:text-base">
          No books found.{" "}
          <Link to="/add-book" className="text-brand hover:underline">
            Upload Now
          </Link>{" "}
        </p>
      </div>
    );

  return (
    <div className="flex min-h-screen justify-center py-14 lg:py-18">
      {isModalOpen && (
        <ConfirmDeleteModal
          closeModal={closeModal}
          handelDelete={handelDelete}
          title={deleteBook.title}
        />
      )}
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
                {data.map((book, idx) => {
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
                        <div className="text-primary flex items-center justify-start gap-1.5 text-sm lg:text-base">
                          <Star className="size-5 fill-amber-500 text-amber-500" />
                          {book.rating}
                        </div>
                      </td>
                      <td className="border-secondaryBg border-t border-b px-6 py-4 text-center">
                        <button
                          onClick={() => showModal(book)}
                          className="inline-block cursor-pointer rounded-lg bg-[#ffcccc] px-5 py-2 text-sm font-medium whitespace-nowrap text-red-600 opacity-90 outline-0 transition-all hover:opacity-100 active:scale-95 lg:text-base"
                        >
                          Delete Book
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyBooks;
