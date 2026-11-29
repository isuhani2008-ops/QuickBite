
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Signup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters long.");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Signup failed.");
      }

      setMessage("Account created successfully! Redirecting to login...");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      setError(
        err.message === "Failed to fetch"
          ? "Cannot connect to the server. Please try again later."
          : err.message
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F8F2E9] px-4 py-12">

      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl md:grid-cols-2">

        {/* LEFT DESIGN PANEL */}
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#38251B] p-12 text-white md:flex">

          <div>
            <Link to="/" className="text-3xl font-bold tracking-wide">
              Quick<span className="text-[#C8A889]">Bite.</span>
            </Link>

            <p className="mt-3 text-sm tracking-widest text-[#C8A889]">
              YOUR CAMPUS FOOD PARTNER
            </p>
          </div>

          <div className="relative z-10">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#C8A889]">
              Welcome to QuickBite
            </p>

            <h1 className="font-serif text-5xl font-bold leading-tight">
              Good food.
              <br />
              Great moments.
            </h1>

            <p className="mt-6 max-w-sm leading-7 text-[#E9D9C7]">
              Create your account and enjoy delicious campus meals,
              easy ordering and a better food experience.
            </p>
          </div>

          <p className="text-sm text-[#C8A889]">
            Freshly prepared. Simply enjoyed.
          </p>

          <div className="absolute -bottom-24 -right-20 h-80 w-80 rounded-full border-[35px] border-[#6F4933]/40" />
          <div className="absolute -right-12 top-24 h-40 w-40 rounded-full bg-[#A77B59]/10" />
        </div>

        {/* SIGNUP FORM */}
        <div className="px-6 py-10 sm:px-12 md:py-14">

          <div className="mb-8">
            <Link to="/" className="text-xl font-extrabold text-[#70452E] md:hidden">
              QuickBite.
            </Link>

            <p className="mt-5 text-sm font-bold uppercase tracking-[0.2em] text-[#A77B59]">
              Create your account
            </p>

            <h2 className="mt-2 font-serif text-4xl font-bold text-[#38251B]">
              Sign Up
            </h2>

            <p className="mt-3 text-sm text-[#80654F]">
              Join QuickBite and order your favourite food.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* NAME */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#503C30]">
                Full Name
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
                autoComplete="name"
                className="w-full rounded-xl border border-[#DDC3A9] bg-[#FAF6F0] px-4 py-3.5 text-[#38251B] outline-none transition focus:border-[#70452E] focus:ring-2 focus:ring-[#A77B59]/20"
              />
            </div>

            {/* EMAIL */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#503C30]">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
                autoComplete="email"
                className="w-full rounded-xl border border-[#DDC3A9] bg-[#FAF6F0] px-4 py-3.5 text-[#38251B] outline-none transition focus:border-[#70452E] focus:ring-2 focus:ring-[#A77B59]/20"
              />
            </div>

            {/* PHONE */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#503C30]">
                Phone Number
              </label>

              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter your phone number"
                required
                autoComplete="tel"
                className="w-full rounded-xl border border-[#DDC3A9] bg-[#FAF6F0] px-4 py-3.5 text-[#38251B] outline-none transition focus:border-[#70452E] focus:ring-2 focus:ring-[#A77B59]/20"
              />
            </div>

            {/* PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#503C30]">
                Password
              </label>

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Create a password"
                required
                minLength={8}
                autoComplete="new-password"
                className="w-full rounded-xl border border-[#DDC3A9] bg-[#FAF6F0] px-4 py-3.5 text-[#38251B] outline-none transition focus:border-[#70452E] focus:ring-2 focus:ring-[#A77B59]/20"
              />

              <p className="mt-1 text-xs text-[#80654F]">
                Use at least 8 characters.
              </p>
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-[#503C30]">
                Confirm Password
              </label>

              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Enter your password again"
                required
                autoComplete="new-password"
                className="w-full rounded-xl border border-[#DDC3A9] bg-[#FAF6F0] px-4 py-3.5 text-[#38251B] outline-none transition focus:border-[#70452E] focus:ring-2 focus:ring-[#A77B59]/20"
              />
            </div>

            {/* ERROR MESSAGE */}
            {error && (
              <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            {/* SUCCESS MESSAGE */}
            {message && (
              <p role="status" className="rounded-xl bg-green-50 p-3 text-sm font-medium text-green-700">
                {message}
              </p>
            )}

            {/* SUBMIT */}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl bg-[#70452E] py-4 font-bold text-white shadow-lg transition hover:bg-[#38251B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>

          </form>

          <p className="mt-7 text-center text-sm text-[#80654F]">
            Already have an account?{" "}
            <Link
              to="/login"
              className="font-bold text-[#70452E] hover:text-[#38251B]"
            >
              Login
            </Link>
          </p>

          <Link
            to="/"
            className="mt-6 block text-center text-sm font-semibold text-[#A77B59] hover:text-[#38251B]"
          >
            ← Back to Home
          </Link>

        </div>
      </div>
    </div>
  );
}

export default Signup;
