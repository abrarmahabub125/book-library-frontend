import { createRoot } from "react-dom/client";
import "./index.css";
import { RouterProvider } from "react-router";
import router from "./Route.config";
import { AuthProvider } from "./context/AuthProvider";
import { ToastContainer, Bounce } from "react-toastify";
import { Suspense } from "react";
import Loader from "./components/Loader";

createRoot(document.getElementById("root")).render(
  <Suspense fallback={<Loader />}>
    <AuthProvider>
      <RouterProvider router={router} fallbackElement={<Loader />} />
      <ToastContainer
        position="top-right"
        autoClose={2000}
        hideProgressBar={true}
        newestOnTop={false}
        closeOnClick={true}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
        transition={Bounce}
      />
    </AuthProvider>
  </Suspense>,
);
