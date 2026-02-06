import { createBrowserRouter } from "react-router";
import RootLayout from "./layouts/RootLayout";
import NotFound from "./pages/NotFound";
import ProtectedRoute from "./pages/ProtectedRoute";
import { lazy } from "react";
import Loader from "./components/Loader";

//==========================================================//

const HomePage = lazy(() => import("./pages/HomePage"));
const AllBooksPage = lazy(() => import("./pages/AllBooksPage"));
const AddBook = lazy(() => import("./pages/AddBook"));
const BookDetails = lazy(() => import("./pages/BookDetails"));
const LoginForm = lazy(() => import("./pages/Login"));
const SignUpForm = lazy(() => import("./pages/SignUpForm"));
const MyBooks = lazy(() => import("./pages/MyBooks"));

// ========================================================= //

const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    hydrateFallbackElement: <Loader />,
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
        path: "book-details/:id",
        Component: BookDetails,
        loader: async ({ params }) => {
          const res = await fetch(
            `https://json-server-backend-wiw7.onrender.com/books?id=${params.id}`,
          );
          const book = await res.json();
          return book;
        },
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: "add-book",
            Component: AddBook,
          },
          {
            path: "my-books",
            Component: MyBooks,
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
