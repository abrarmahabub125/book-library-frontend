// SignUpForm.jsx
import { useState } from "react";
import { Link, useNavigate } from "react-router"; // fixed import (assuming react-router-dom)
import { toast } from "react-toastify";

export default function SignUpForm() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    profilePhotoUrl: "",
    agreeToTerms: false,
  });
  const navigate = useNavigate();

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
    }

    // Profile photo URL (optional)
    if (
      !formData.profilePhotoUrl &&
      !/^https?:\/\/.*\.(png|jpg|jpeg|gif|webp|svg)$/i.test(
        formData.profilePhotoUrl,
      )
    ) {
      newErrors.profilePhotoUrl =
        "Please enter a valid image URL (png, jpg, jpeg, gif, webp, svg)";
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = "You must agree to the terms";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        await fetch("https://json-server-backend-wiw7.onrender.com//users", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        });

        setTimeout(() => {
          toast.success("Account successfully created.");
          setFormData((prev) => ({
            ...prev,
            fullName: "",
            email: "",
            password: "",
            profilePhotoUrl: "",
            agreeToTerms: false,
          }));
          navigate("/login");
        }, 300);
      } catch (error) {
        console.log(error);
        toast.error("Something went wrong.");
      }
    }
  };

  return (
    <div className="bg-secondaryBg flex min-h-screen flex-col justify-center px-4 py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-primary mt-6 text-center text-3xl font-bold tracking-tight">
          Create a new account
        </h2>
        <p className="text-secondary mt-2 text-center text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-indigo-600 hover:text-indigo-500"
          >
            Log in
          </Link>
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-main px-4 py-8 sm:rounded-2xl sm:px-10">
          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="text-secondary block text-sm font-medium"
              >
                Full name
              </label>
              <div className="mt-1">
                <input
                  id="fullName"
                  autoComplete="off"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={`block w-full rounded-lg border ${
                    errors.fullName ? "border-red-500" : "border-tertiary"
                  } text-primary placeholder-secondary px-4 py-3 transition-colors focus:border-2 sm:text-sm`}
                  placeholder="John Doe"
                />
                {errors.fullName && (
                  <p className="mt-1 text-sm text-red-600">{errors.fullName}</p>
                )}
              </div>
            </div>

            {/* Email */}
            <div>
              <label
                htmlFor="email"
                className="text-secondary block text-sm font-medium"
              >
                Email address
              </label>
              <div className="mt-1">
                <input
                  id="email"
                  name="email"
                  autoComplete="off"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`block w-full rounded-lg border ${
                    errors.email ? "border-red-500" : "border-tertiary"
                  } text-primary placeholder-secondary px-4 py-3 transition-all sm:text-sm`}
                  placeholder="name@example.com"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email}</p>
                )}
              </div>
            </div>

            {/* Profile Photo URL */}
            <div>
              <label
                htmlFor="profilePhotoUrl"
                className="text-secondary block text-sm font-medium"
              >
                Profile photo URL (optional)
              </label>
              <div className="mt-1">
                <input
                  id="profilePhotoUrl"
                  name="profilePhotoUrl"
                  autoComplete="off"
                  type="url"
                  value={formData.profilePhotoUrl}
                  onChange={handleChange}
                  className={`block w-full rounded-lg border ${
                    errors.profilePhotoUrl
                      ? "border-red-500"
                      : "border-gray-300"
                  } text-primary placeholder-secondary px-4 py-3 transition-colors sm:text-sm`}
                  placeholder="https://images.unsplash.com/photo-..."
                />
                {errors.profilePhotoUrl && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.profilePhotoUrl}
                  </p>
                )}
                {formData.profilePhotoUrl && !errors.profilePhotoUrl && (
                  <div className="mt-2">
                    <p className="text-xs text-gray-500">Preview:</p>
                    <img
                      src={formData.profilePhotoUrl}
                      alt="Profile preview"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/80?text=Invalid";
                      }}
                      className="mt-1 h-16 w-16 rounded-full border border-gray-200 object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Password */}
            <div>
              <label
                htmlFor="password"
                className="text-secondary block text-sm font-medium"
              >
                Password
              </label>
              <div className="mt-1">
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="off"
                  value={formData.password}
                  onChange={handleChange}
                  className={`block w-full rounded-lg border ${
                    errors.password ? "border-red-500" : "border-gray-300"
                  } text-primary placeholder-secondary px-4 py-3 transition-colors focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm`}
                  placeholder="••••••••"
                />
                {errors.password && (
                  <p className="mt-1 text-sm text-red-600">{errors.password}</p>
                )}
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start">
              <div className="flex h-5 items-center">
                <input
                  id="agreeToTerms"
                  name="agreeToTerms"
                  type="checkbox"
                  checked={formData.agreeToTerms}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
                />
              </div>
              <div className="ml-3 text-sm">
                <label
                  htmlFor="agreeToTerms"
                  className="font-medium text-gray-700"
                >
                  I agree to the{" "}
                  <a href="#" className="text-indigo-600 hover:text-indigo-500">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="text-indigo-600 hover:text-indigo-500">
                    Privacy Policy
                  </a>
                </label>
                {errors.agreeToTerms && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.agreeToTerms}
                  </p>
                )}
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                className="group bg-brand relative flex w-full justify-center rounded-lg px-4 py-3 text-sm font-semibold text-white opacity-90 outline-0 transition-all hover:opacity-100 active:scale-98"
              >
                Create account
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
