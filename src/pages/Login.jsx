import { useForm } from "react-hook-form";
import { Link } from "react-router";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function LoginForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const navigate = useNavigate();
  const { login } = useContext(AuthContext);

  const onSubmit = async ({ email, password }) => {
    try {
      const res = await fetch(
        `https://json-server-backend-wiw7.onrender.com/users?email=${email}&password=${password}`,
      );
      const [user] = await res.json();

      if (user) {
        toast.success("Login successful.");
        login(user);
        reset(); //form reset
        navigate("/");
        // window.location.reload();
      } else {
        toast.error("Invalid credentials!");
      }
    } catch (error) {
      console.log(error);
      toast.error("Something went wrong.");
    }
  };

  return (
    <div className="bg-secondaryBg flex min-h-screen items-center justify-center px-4">
      <div className="bg-main w-full max-w-md rounded-2xl p-8 shadow-lg">
        <h2 className="text-primary mb-6 text-center text-2xl font-bold">
          Login
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Email Field */}
          <div>
            <label className="text-secondary mb-1 block text-sm font-medium">
              Email Address
            </label>
            <input
              type="email"
              autoComplete="off"
              placeholder="you@example.com"
              className={`text-primary border-tertiary focus:border-brand placeholder:text-secondary mt-0.5 w-full rounded-lg border px-4 py-2.5 transition outline-none focus:border-2 ${
                errors.email ? "border-red-500" : "border-tertiary"
              }`}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-500">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="text-secondary mb-1 block text-sm font-medium">
              Password
            </label>
            <input
              type="password"
              autoComplete="off"
              placeholder="••••••••"
              className={`text-primary border-tertiary placeholder:text-secondary focus:border-brand mt-0.5 w-full rounded-lg border px-4 py-2.5 transition outline-none focus:border-2 ${
                errors.email ? "border-red-500" : "border-tertiary"
              }`}
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              })}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-500">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember Me */}
          <div className="flex items-center justify-between text-sm">
            <label className="text-secondary flex items-center gap-2">
              <input type="checkbox" {...register("remember")} />
              Remember me
            </label>
            <a href="#" className="text-blue-600 hover:underline">
              Forgot password?
            </a>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-brand w-full cursor-pointer rounded-lg py-2.5 font-semibold text-white opacity-90 transition hover:opacity-100 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </button>
          <p className="text-secondary text-center text-sm">
            Don't have an account?{" "}
            <Link to="/signup" className="text-blue-500 hover:underline">
              Sign Up
            </Link>{" "}
          </p>
        </form>
      </div>
    </div>
  );
}
