// src/components/AboutSection.jsx
import React from "react";
import { Link } from "react-router";

const AboutSection = () => {
  return (
    <section className="bg-main py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid items-center gap-12 lg:grid-cols-2 xl:gap-16">
          {/* Left - Image */}
          <div className="relative order-2 overflow-hidden rounded-2xl lg:order-1">
            <div className="aspect-[4/3] md:aspect-[5/4] lg:aspect-[4/3]">
              <img
                src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=800&auto=format&fit=crop&q=80"
                alt="Cozy library reading corner with bookshelves"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                loading="lazy"
              />
            </div>

            <div className="bg--to-t pointer-events-none absolute inset-0 from-black/30 via-transparent to-transparent"></div>
          </div>

          {/* Right - Text content */}
          <div className="order-1 lg:order-2">
            <div className="max-w-xl space-y-6">
              <div>
                <span className="bg-brand/10 text-primary mb-4 inline-block rounded-full px-4 py-1.5 text-sm font-medium tracking-wide">
                  Since 2018
                </span>
                <h2 className="text-primary text-3xl font-bold tracking-tight md:text-4xl">
                  A Home for
                  <span className="text-brand"> Stories</span>
                </h2>
              </div>

              <p className="text-secondary text-lg leading-relaxed">
                Welcome to{" "}
                <span className="text-primary font-semibold">
                  Book Store Library
                </span>{" "}
                — a place where every book finds its reader and every reader
                finds their next favorite story.
              </p>

              <div className="text-secondary space-y-5">
                <p>
                  We believe books are more than paper and ink — they are
                  doorways to new worlds, quiet companions during difficult
                  times, and sparks that light up curious minds.
                </p>

                <p>
                  Our collection of over{" "}
                  <strong className="text-primary">28,000 titles</strong> spans
                  fiction, non-fiction, poetry, graphic novels, children's
                  literature, rare editions, and local authors — carefully
                  curated for readers of every age and interest.
                </p>
              </div>

              {/* Highlights / Stats */}
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center">
                  <div className="text-brand text-3xl font-bold md:text-4xl">
                    28k+
                  </div>
                  <div className="text-primary mt-1 text-sm">Books</div>
                </div>
                <div className="text-center">
                  <div className="text-brand text-3xl font-bold md:text-4xl">
                    14k+
                  </div>
                  <div className="text-primary mt-1 text-sm">Members</div>
                </div>
                <div className="text-center">
                  <div className="text-brand text-3xl font-bold md:text-4xl">
                    320+
                  </div>
                  <div className="text-primary mt-1 text-sm">Events/year</div>
                </div>
              </div>

              <div className="pt-6">
                <Link
                  to="/signup"
                  className="bg-brand inline-flex items-center gap-2 rounded-lg px-6 py-2.5 font-medium text-white opacity-90 shadow-md transition-all hover:opacity-100 active:scale-95"
                >
                  Sign up to Explore
                  <svg
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
