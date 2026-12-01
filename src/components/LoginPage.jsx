import React from "react";
import { useForm } from "react-hook-form";
import api from "../api/api"
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm();

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    //console.log(data);

    // Example
    try{
      const response = await api.post("/api/auth/public/login", data);

      const token = response.data.token;

      localStorage.setItem("token",`Bearer ${token}`);

      toast.success("Login Successfull !");
      //console.log(response)
      navigate("/dashboard")


    }catch(error){
      console.log(error)
      toast.error("Login Failed!");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-indigo-100 flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid lg:grid-cols-2">

        {/* Left Panel */}
        <div className="hidden lg:flex flex-col justify-center bg-blue-600 text-white p-12">

          <h1 className="text-5xl font-bold">
            Welcome Back
          </h1>

          <p className="mt-6 text-lg leading-8 text-blue-100">
            Log in to ClipLink and continue managing your shortened URLs
            securely and effortlessly.
          </p>

          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-3">
              <span className="text-2xl">🔗</span>
              Manage all your shortened links
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">📊</span>
              View your URL history
            </div>

            <div className="flex items-center gap-3">
              <span className="text-2xl">⚡</span>
              Fast & Secure Authentication
            </div>

          </div>

        </div>

        {/* Login Form */}
        <div className="p-10 md:p-14">

          <h2 className="text-4xl font-bold text-gray-800">
            Login
          </h2>

          <p className="text-gray-500 mt-2">
            Sign in to your ClipLink account.
          </p>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-5 mt-8"
          >

            {/* Username */}
            <div>

              <label className="font-medium text-gray-700">
                Username
              </label>

              <input
                type="text"
                placeholder="Enter username"
                className="w-full mt-2 border rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                {...register("username", {
                  required: "Username is required",
                  minLength: {
                    value: 3,
                    message: "Minimum 3 characters",
                  },
                })}
              />

              <p className="text-red-500 text-sm mt-1">
                {errors.username?.message}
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
                })}
              />

              <p className="text-red-500 text-sm mt-1">
                {errors.password?.message}
              </p>

            </div>

            {/* Remember + Forgot */}
            <div className="flex justify-between items-center text-sm">

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" />
                Remember Me
              </label>

              <a
                href="/forgot-password"
                className="text-blue-600 hover:underline"
              >
                Forgot Password?
              </a>

            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold transition disabled:opacity-50"
            >
              {isSubmitting ? "Signing In..." : "Login"}
            </button>

          </form>

          {/* Divider */}
          <div className="flex items-center my-8">
            <div className="flex-1 h-px bg-gray-300"></div>
            <span className="mx-4 text-gray-500 text-sm">
              OR
            </span>
            <div className="flex-1 h-px bg-gray-300"></div>
          </div>

          {/* Register */}
          <div className="text-center">

            <p className="text-gray-600">
              Don't have an account?
            </p>

            <a
              href="/register"
              className="inline-block mt-3 px-8 py-3 border-2 border-blue-600 text-blue-600 rounded-xl hover:bg-blue-600 hover:text-white transition font-semibold"
            >
              Create Account
            </a>

          </div>

        </div>

      </div>
    </div>
  );
};

export default LoginPage;
