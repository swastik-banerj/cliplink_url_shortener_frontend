import { useForm } from "react-hook-form";
import api from "../api/api";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const RegisterPage = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm();

  const password = watch("password");
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    //console.log(data);
    // API call
    try{

      const response = await api.post(
        "/api/auth/public/register",
        data
      );

      navigate("/login");
      toast.success("Registration Successfull !");
      console.log(response)

    } catch(error) {
      console.log(error);
       toast.error("Registration Failed !");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* Left Side */}
        <div className="hidden lg:flex flex-col justify-center bg-blue-600 text-white p-12">
          <h1 className="text-5xl font-bold">
            ClipLink
          </h1>

          <p className="mt-6 text-lg leading-8 text-blue-100">
            Create your account and start shortening URLs in seconds.
            Fast, secure and reliable.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-3">
              <span className="text-2xl">🚀</span>
              Fast URL Shortening
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">🔒</span>
              Secure Authentication
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              Instant Redirection
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div className="p-10 md:p-14">
          <h2 className="text-4xl font-bold text-gray-800">
            Create Account
          </h2>

          <p className="text-gray-500 mt-2">
            Join ClipLink today.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 space-y-5"
          >
            {/* User Name */}
            <div>
              <label className="font-medium text-gray-700">
                Username
              </label>

              <input
                type="text"
                placeholder="Username"
                className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("username", {
                  required: "username is required",
                })}
              />

              <p className="text-red-500 text-sm mt-1">
                {errors.name?.message}
              </p>
            </div>

            {/* Email */}
            <div>
              <label className="font-medium text-gray-700">
                Email
              </label>

              <input
                type="email"
                placeholder="john@example.com"
                className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value:
                      /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                    message: "Invalid email",
                  },
                })}
              />

              <p className="text-red-500 text-sm mt-1">
                {errors.email?.message}
              </p>
            </div>

            {/* Password */}
            <div>
              <label className="font-medium text-gray-700">
                Password
              </label>

              <input
                type="password"
                placeholder="Enter password"
                className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("password", {
                  required: "Password is required",
                  minLength: {
                    value: 6,
                    message: "Minimum 6 characters",
                  },
                })}
              />

              <p className="text-red-500 text-sm mt-1">
                {errors.password?.message}
              </p>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="font-medium text-gray-700">
                Confirm Password
              </label>

              <input
                type="password"
                placeholder="Confirm password"
                className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("confirmPassword", {
                  required: "Confirm your password",
                  validate: (value) =>
                    value === password || "Passwords do not match",
                })}
              />

              <p className="text-red-500 text-sm mt-1">
                {errors.confirmPassword?.message}
              </p>
            </div>

            <button
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
            >
              {isSubmitting ? "Creating Account..." : "Register"}
            </button>
          </form>

          <div className="text-center mt-8">
            <p className="text-gray-600">
              Already have an account?
              <a
                href="/login"
                className="text-blue-600 font-semibold ml-2 hover:underline"
              >
                Login
              </a>
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default RegisterPage;