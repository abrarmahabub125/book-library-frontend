// BookCard.jsx
import { useState } from "react";
import { Link } from "react-router";

function BookCard({ book }) {
  const { id, imageLink, author, title, rating } = book;

  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className={`group relative aspect-[3/4.5] shrink-0`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Main container with shadow & rounded corners */}
      <div
        className={`border-secondaryBg relative h-full overflow-hidden rounded-md border shadow-lg shadow-black/20`}
      >
        {/* Book cover image */}
        <img
          src={imageLink}
          alt={title}
          className={`h-full w-full object-cover transition-all duration-300 ease-out ${isHovered ? "scale-[1.03] shadow-xl shadow-black/30" : "scale-100"}`}
          loading="lazy"
        />

        {/* Rating badge - appears on hover */}
        <div
          className={`absolute top-3 right-3 flex items-center gap-1.5 rounded-full bg-black/75 px-2.5 py-1.5 text-sm font-medium text-white shadow-md backdrop-blur-sm transition-all duration-300 ease-out ${
            isHovered
              ? "translate-x-0 opacity-100"
              : "pointer-events-none translate-x-6 opacity-0"
          } `}
        >
          <svg
            className="h-4 w-4 fill-current text-yellow-400"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-sm">{rating}</span>
        </div>

        {/* Bottom overlay with "View Details" */}
        <div
          className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 via-black/40 to-transparent transition-all duration-400 ease-out ${
            isHovered
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-8 opacity-0"
          } `}
        >
          <div className="p-4 pt-12">
            <Link
              to={`/book-details/${id}`}
              className="block w-full rounded-lg bg-white/90 px-5 py-2 text-center text-sm font-medium text-gray-900 shadow-md transition-all duration-200 hover:scale-[1.02] hover:bg-white hover:shadow-lg active:scale-95 lg:py-3 lg:text-base"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>

      {/* Title & author (optional - shown always below card) */}
      <div className="mt-3 px-1 text-center">
        <h3 className="text-primary line-clamp-2 text-sm font-medium lg:text-base">
          {title}
        </h3>
        <p className="text-secondary mt-0.5 text-xs lg:text-sm">{author}</p>
      </div>
    </div>
  );
}

export default BookCard;
