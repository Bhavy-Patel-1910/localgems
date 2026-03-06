import React from 'react';
import { useForm } from 'react-hook-form';

export const Signup = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Signup Data:", data);
    alert("Account created successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
        <h2 className="text-3xl font-extrabold text-gray-800 text-center mb-2">
          Create Account
        </h2>
        <p className="text-gray-500 text-center mb-8 text-sm">Join us to get started</p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Full Name Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="John Doe"
              {...register("fullName", { 
                required: "Full name is required",
                minLength: { value: 2, message: "Name is too short" }
              })}
              className={`w-full px-4 py-3 border rounded-xl outline-none transition-all ${
                errors.fullName ? "border-red-500 ring-1 ring-red-100" : "border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              }`}
            />
            {errors.fullName && (
              <p className="text-red-500 text-xs mt-1 font-medium">{errors.fullName.message}</p>
            )}
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>
            <input
              type="email"
              placeholder="name@example.com"
              {...register("email", { 
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Please enter a valid email address"
                }
              })}
              className={`w-full px-4 py-3 border rounded-xl outline-none transition-all ${
                errors.email ? "border-red-500 ring-1 ring-red-100" : "border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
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
                  hasUpper: (v) => /[A-Z]/.test(v) || "Include 1 capital letter",
                  hasLower: (v) => /[a-z]/.test(v) || "Include 1 small letter",
                  hasNumber: (v) => /[0-9]/.test(v) || "Include 1 number",
                  hasSpecial: (v) => /[^A-Za-z0-9]/.test(v) || "Include 1 special character",
                }
              })}
              className={`w-full px-4 py-3 border rounded-xl outline-none transition-all ${
                errors.password ? "border-red-500 ring-1 ring-red-100" : "border-gray-300 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
              }`}
            />
            
            {/* Password Hint / Requirement List */}
            <div className="mt-2 space-y-1">
               {errors.password && (
                <p className="text-red-500 text-xs font-medium leading-relaxed">
                  {errors.password.message}
                </p>
              )}
              <p className="text-[10px] text-gray-400 italic">
                Password must contain 8+ chars, Uppercase, Lowercase, Number, and Special symbol.
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all active:scale-95 mt-4"
          >
            Create Account
          </button>

          <div className="text-center mt-4">
            <p className="text-sm text-gray-500">
              Already have an account? <span className="text-indigo-600 font-bold cursor-pointer hover:underline">Log In</span>
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};