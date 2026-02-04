import { createBrowserRouter } from "react-router";
import RootLayout from "./layouts/RootLayout";
import HomePage from "./pages/HomePage";
import AllBooksPage from "./pages/AllBooksPage";
import AddBook from "./pages/AddBook";
import UpdateBook from "./pages/UpdateBook";
import MyBooks from "./pages/MyBooks";
import BookDetails from "./pages/BookDetails";
import LoginForm from "./pages/Login";
import NotFound from "./pages/NotFound";
import SignUpForm from "./pages/SignUpForm";
import ProtectedRoute from "./pages/ProtectedRoute";
// ========================================================= //

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <NotFound />,
    children: [
      {
        path: "/",
        Component: HomePage,
        loader: async () => {
          const res = await fetch(
            "https://json-server-backend-wiw7.onrender.com/books",
          );
          const books = await res.json();
          return books;
        },
      },
      {
        path: "login",
        Component: LoginForm,
      },
      {
        path: "signup",
        Component: SignUpForm,
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "all-books",
            Component: AllBooksPage,
            loader: async () => {
              const res = await fetch(
                "https://json-server-backend-wiw7.onrender.com/books",
              );
              const books = await res.json();
              return books;
            },
          },

          {
            path: "add-book",
            Component: AddBook,
          },
          {
            path: "update-book/:id",
            Component: UpdateBook,
          },
          {
            path: "my-books",
            Component: MyBooks,
          },
          {
            path: "book-details/:id",
            Component: BookDetails,
            loader: async ({ params }) => {
              const res = await fetch(
                `https://json-server-backend-wiw7.onrender.com/books?id=${params.id}`,
              );
              const book = res.json();
              return book;
            },
          },
        ],
      },
    ],
  },

  {
    path: "*",
    Component: NotFound,
  },
]);

export default router;
