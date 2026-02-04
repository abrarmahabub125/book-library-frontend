import { useState } from "react";
import { toast } from "react-toastify";

export default function BookUploadForm() {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    country: "",
    language: "",
    pages: "",
    year: "",
    imageLink: "",
    about: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.title.trim()) newErrors.title = "Title is required";
    if (!formData.author.trim()) newErrors.author = "Author is required";
    if (!formData.country.trim()) newErrors.country = "Country is required";
    if (!formData.language.trim()) newErrors.language = "Language is required";

    if (!formData.pages) newErrors.pages = "Pages is required";
    else if (!/^\d+$/.test(formData.pages) || Number(formData.pages) < 1)
      newErrors.pages = "Enter a valid number of pages";

    if (!formData.year) newErrors.year = "Year is required";
    else {
      const yearNum = Number(formData.year);
      if (!/^\d{4}$/.test(formData.year) || yearNum < 1000 || yearNum > 2026)
        newErrors.year = "Enter a valid 4-digit year";
    }

    if (
      !formData.imageLink &&
      !/^https?:\/\/.+\.(jpg|jpeg|png|webp|gif)$/i.test(formData.imageLink)
    ) {
      newErrors.imageLink =
        "Please enter a valid image URL (jpg, png, webp, gif)";
    }

    if (!formData.about.trim()) newErrors.about = "Description is required";
    else if (formData.about.trim().length < 20)
      newErrors.about = "Description should be at least 20 characters";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const uploadData = async (data) => {
    try {
      setSubmitted(true);
      const res = await fetch(
        "https://json-server-backend-wiw7.onrender.com/books",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(data),
        },
      );

      if (!res) return toast.error("Something went wrong.");

      // reset errors
      setErrors({});
      // reset form
      setFormData({
        title: "",
        author: "",
        country: "",
        language: "",
        pages: "",
        year: "",
        imageLink: "",
        about: "",
      });
      setSubmitted(false); // reset state
      toast.success("Book successfully uploaded.");
    } catch (e) {
      console.log(e);
      toast.error("Something went wrong.");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      const {
        title,
        author,
        imageLink,
        about,
        country,
        language,
        pages,
        year,
      } = formData;

      const rating = Math.random() * 5;

      const uploadedBook = {
        userId: localStorage.getItem("user_id"),
        id: String(Date.now()),
        author: author,
        country: country,
        imageLink: imageLink,
        language: language,
        pages: pages,
        title: title,
        year: year,
        rating: rating < 1 ? 1 : rating.toFixed(1),
        about: about,
      };

      uploadData(uploadedBook);
    }
  };

  // ✅ FIXED INPUT STYLES
  const inputBaseClasses = `
    block w-full rounded-lg border px-4 py-2.5 shadow-sm
    bg-main text-primary placeholder:text-secondary
    border-secondary/70 ring-1 ring-transparent
    transition-[border-color,box-shadow] duration-200 ease-in-out
    focus:outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 focus:shadow-md
  `;

  const inputErrorClasses =
    "border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/30";

  return (
    <div className="bg-secondaryBg min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="border-secondaryBg bg-main overflow-hidden rounded-2xl border shadow-xl">
          <div className="px-6 py-5 sm:px-10">
            <h2 className="text-primary text-center text-xl font-bold sm:text-2xl lg:text-3xl">
              Add New Book to Library
            </h2>
            <p className="text-secondary mt-2 text-center">
              Fill in the book details below
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/** TITLE */}
              <div>
                <label className="text-secondary mb-1 block text-sm font-medium">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  autoComplete="off"
                  value={formData.title}
                  onChange={handleChange}
                  className={`${inputBaseClasses} ${errors.title ? inputErrorClasses : ""}`}
                  placeholder="The Name of the Wind"
                />
                {errors.title && (
                  <p className="mt-1.5 text-sm text-red-600">{errors.title}</p>
                )}
              </div>

              {/** AUTHOR */}
              <div>
                <label className="text-secondary mb-1 block text-sm font-medium">
                  Author *
                </label>
                <input
                  type="text"
                  name="author"
                  autoComplete="off"
                  value={formData.author}
                  onChange={handleChange}
                  className={`${inputBaseClasses} ${errors.author ? inputErrorClasses : ""}`}
                  placeholder="Patrick Rothfuss"
                />
                {errors.author && (
                  <p className="mt-1.5 text-sm text-red-600">{errors.author}</p>
                )}
              </div>

              {/** COUNTRY */}
              <div>
                <label className="text-secondary mb-1 block text-sm font-medium">
                  Country *
                </label>
                <input
                  type="text"
                  name="country"
                  autoComplete="off"
                  value={formData.country}
                  onChange={handleChange}
                  className={`${inputBaseClasses} ${errors.country ? inputErrorClasses : ""}`}
                  placeholder="United States"
                />
                {errors.country && (
                  <p className="mt-1.5 text-sm text-red-600">
                    {errors.country}
                  </p>
                )}
              </div>

              {/** LANGUAGE */}
              <div>
                <label className="text-secondary mb-1 block text-sm font-medium">
                  Language *
                </label>
                <input
                  type="text"
                  name="language"
                  autoComplete="off"
                  value={formData.language}
                  onChange={handleChange}
                  className={`${inputBaseClasses} ${errors.language ? inputErrorClasses : ""}`}
                  placeholder="English"
                />
                {errors.language && (
                  <p className="mt-1.5 text-sm text-red-600">
                    {errors.language}
                  </p>
                )}
              </div>

              {/** PAGES */}
              <div>
                <label className="text-secondary mb-1 block text-sm font-medium">
                  Pages *
                </label>
                <input
                  type="number"
                  name="pages"
                  autoComplete="off"
                  value={formData.pages}
                  onChange={handleChange}
                  min="1"
                  className={`${inputBaseClasses} ${errors.pages ? inputErrorClasses : ""}`}
                  placeholder="662"
                />
                {errors.pages && (
                  <p className="mt-1.5 text-sm text-red-600">{errors.pages}</p>
                )}
              </div>

              {/** YEAR */}
              <div>
                <label className="text-secondary mb-1 block text-sm font-medium">
                  Year Published *
                </label>
                <input
                  type="number"
                  name="year"
                  autoComplete="off"
                  value={formData.year}
                  onChange={handleChange}
                  min="1000"
                  max="2026"
                  className={`${inputBaseClasses} ${errors.year ? inputErrorClasses : ""}`}
                  placeholder="2007"
                />
                {errors.year && (
                  <p className="mt-1.5 text-sm text-red-600">{errors.year}</p>
                )}
              </div>
            </div>

            {/** IMAGE */}
            <div>
              <label className="text-secondary mb-1 block text-sm font-medium">
                Image URL
              </label>
              <input
                type="url"
                name="imageLink"
                autoComplete="off"
                value={formData.imageLink}
                onChange={handleChange}
                className={`${inputBaseClasses} ${errors.imageLink ? inputErrorClasses : ""}`}
                placeholder="https://images.example.com/book-cover.jpg"
              />
              {errors.imageLink && (
                <p className="mt-1.5 text-sm text-red-600">
                  {errors.imageLink}
                </p>
              )}
            </div>

            {/** ABOUT */}
            <div>
              <label className="text-secondary mb-1 block text-sm font-medium">
                About the Book *
              </label>
              <textarea
                name="about"
                autoComplete="off"
                rows={5}
                value={formData.about}
                onChange={handleChange}
                className={`${inputBaseClasses} min-h-30 ${errors.about ? inputErrorClasses : ""}`}
              />
              {errors.about && (
                <p className="mt-1.5 text-sm text-red-600">{errors.about}</p>
              )}
            </div>

            {/** SUBMIT */}
            <button
              type="submit"
              disabled={submitted}
              className={`w-full rounded-xl px-6 py-3 font-medium text-white shadow-lg transition-all duration-200 ${
                submitted
                  ? "bg-brand cursor-not-allowed"
                  : "bg-brand opacity-90 hover:opacity-100 active:scale-95"
              }`}
            >
              {submitted ? "Processing..." : "Add Book to Library"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
