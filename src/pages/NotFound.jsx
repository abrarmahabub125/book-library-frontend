// src/pages/NotFound.jsx
import { Link } from "react-router";
import { Home } from "lucide-react"; // optional icon library

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-br from-slate-50 to-gray-100">
      {/* Main content - improved vertical centering & padding */}
      <main className="xs:px-6 flex flex-grow items-center justify-center px-5 py-12 sm:py-16 md:py-20 lg:px-8">
        <div className="mx-auto w-full max-w-xl text-center sm:max-w-2xl lg:max-w-3xl">
          {/* 404 - prevent it from becoming absurdly huge on tablets */}
          <p className="xs:text-[7rem] pointer-events-none text-[6rem] leading-none font-black tracking-tighter text-gray-200 select-none sm:text-8xl md:text-9xl">
            404
          </p>

          {/* Main heading - more fluid size progression */}
          <h1 className="xs:text-5xl mt-3 text-4xl font-extrabold tracking-tight text-gray-900 sm:mt-4 sm:text-6xl md:text-7xl">
            Page not found
          </h1>

          {/* Description - improved readability */}
          <p className="xs:text-lg mx-auto mt-5 max-w-prose text-base leading-relaxed text-gray-600 sm:mt-6 sm:text-xl">
            Sorry, we couldn't find the page you're looking for.
            <br className="hidden sm:inline" />
            It might have been moved, renamed, or maybe it never existed.
          </p>

          {/* Buttons - better spacing & stacking control */}
          <div className="xs:flex-row xs:gap-5 mt-8 flex flex-col items-center justify-center gap-4 sm:mt-10 sm:gap-6">
            <Link
              to="/"
              className="xs:w-auto xs:px-8 xs:py-4 xs:text-lg bg-brand inline-flex w-full items-center justify-center gap-2.5 rounded-xl px-7 py-3.5 text-base font-medium text-white shadow-lg shadow-indigo-200/50 transition-all duration-300 hover:bg-indigo-700 hover:shadow-xl hover:shadow-indigo-300/60 focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 focus:ring-offset-gray-50 focus:outline-none active:bg-indigo-800 sm:px-9"
            >
              <Home size={20} className="shrink-0" />
              Back to Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="xs:w-auto xs:px-8 xs:py-4 xs:text-lg w-full rounded-xl border-2 border-gray-300 px-7 py-3.5 text-base font-medium text-gray-700 transition-all duration-300 hover:border-gray-400 hover:bg-gray-50 hover:text-gray-900 active:border-gray-500 active:bg-gray-100 active:text-gray-950 sm:px-9"
            >
              Go Back
            </button>
          </div>

          {/* Optional fun element - smaller on mobile */}
          <div className="pointer-events-none mt-12 opacity-60 select-none sm:mt-16 md:mt-20">
            <p className="xs:text-sm font-mono text-xs text-gray-400 sm:text-base">
              Error message: "Lost in the void... again 🌀"
            </p>
          </div>
        </div>
      </main>

      {/* Footer - keep it slim */}
      <footer className="py-6 text-center text-xs text-gray-500 sm:py-8 sm:text-sm">
        <p>© {new Date().getFullYear()} Your App Name • 404 vibes only</p>
      </footer>
    </div>
  );
}
