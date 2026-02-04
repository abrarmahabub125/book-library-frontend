import { Star } from "lucide-react";
import PremiumInfo from "./PremiumInfo";
import { useLoaderData } from "react-router";

export default function BookDetails() {
  const [book] = useLoaderData();

  return (
    <div className="bg-main h-fit px-4 py-14 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <div className="bg-main grid items-center gap-6 rounded-2xl p-6 md:grid-cols-2 md:p-12">
          {/* 📘 Book Cover */}
          <div className="group justify-self-center">
            <img
              src={book.imageLink}
              alt={book.title}
              className="aspect-3/4.5 relative rounded-3xl object-cover transition duration-500 group-hover:scale-[1.02]"
            />
          </div>

          {/* 📖 Details */}
          <div className="flex h-full flex-col justify-between">
            <div>
              <p className="text-tertiary mb-2 text-sm tracking-[0.3em] uppercase">
                Classic Literature
              </p>

              <h1 className="text-primary text-2xl leading-tight font-semibold md:text-4xl">
                {book.title}
              </h1>

              <p className="text-tertiary mt-3 text-lg">
                by{" "}
                <span className="text-secondary font-medium">
                  {book.author}
                </span>
              </p>

              {/* ⭐ Rating */}
              <div className="mt-6 flex items-center gap-3">
                <div className="flex gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={`${
                        i < Math.round(book.rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-tertiary"
                      }`}
                    />
                  ))}
                </div>
                <span className="text-secondary text-sm font-medium">
                  {book.rating.toFixed(1)} Rating
                </span>
              </div>

              {/* Description */}
              <p className="text-secondary mt-6 leading-relaxed">
                {book.about}
              </p>
            </div>

            {/* 📚 Info Badges */}
            <div className="mt-10 grid grid-cols-2 gap-4 text-sm">
              <PremiumInfo label="Country" value={book.country} />
              <PremiumInfo label="Language" value={book.language} />
              <PremiumInfo label="Pages" value={book.pages} />
              <PremiumInfo label="First Published" value={book.year} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
