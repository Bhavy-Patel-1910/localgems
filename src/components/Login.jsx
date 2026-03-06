import React from 'react';
import { useForm } from 'react-hook-form';

export const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Login Data:", data);
    alert("Form submitted successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-8">
          Welcome Back
        </h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              {...register("email", { 
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Please enter a valid email"
                }
              })}
              className={`w-full px-4 py-3 border rounded-xl outline-none transition-all ${
                errors.email ? "border-red-500 ring-1 ring-red-100" : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              }`}
            />
            {errors.email && (
              <p className="text-red-500 text-xs mt-1 font-medium">{errors.email.message}</p>
            )}
          </div>

          {/* Password Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              {...register("password", { 
                required: "Password is required",
                minLength: { value: 8, message: "Minimum 8 characters required" },
                validate: {
                  hasUpper: (v) => /[A-Z]/.test(v) || "Must include 1 capital letter",
                  hasLower: (v) => /[a-z]/.test(v) || "Must include 1 small letter",
                  hasNumber: (v) => /[0-9]/.test(v) || "Must include 1 number",
                  hasSpecial: (v) => /[^A-Za-z0-9]/.test(v) || "Must include 1 special character (@, $, !, etc.)",
                }
              })}
              className={`w-full px-4 py-3 border rounded-xl outline-none transition-all ${
                errors.password ? "border-red-500 ring-1 ring-red-100" : "border-gray-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              }`}
            />
            
            {/* Password Validation Errors */}
            {errors.password && (
              <p className="text-red-500 text-xs mt-2 font-medium leading-relaxed">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95"
          >
            Sign In
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-500">
              Don't have an account? <span className="text-blue-600 font-bold cursor-pointer hover:underline">Sign Up</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};