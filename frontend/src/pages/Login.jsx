
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [accountType, setAccountType] = useState("customer");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Invalid email or password.");
        return;
      }

      if (!data.token || !data.user) {
        setError("Invalid response from server. Please try again.");
        return;
      }

      const userRole = data.user.role;

      // Customer login
      if (accountType === "customer") {
        if (userRole !== "customer") {
          setError("Please use the Staff login for this account.");
          return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("customerName", data.user.name);

        navigate("/customer-dashboard");
      }

      // Staff login
      else {
        if (userRole !== "admin" && userRole !== "chef") {
          setError("This account is not authorised for Staff login.");
          return;
        }

        localStorage.setItem("token", data.token);
        localStorage.setItem("staffName", data.user.name);
        localStorage.setItem("staffRole", userRole);

        if (userRole === "admin") {
          navigate("/admin-dashboard");
        } else {
          navigate("/chef-dashboard");
        }
      }
    } catch (error) {
      console.error("Login error:", error);
      setError("Unable to connect to the server. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f0e7] px-5 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-2xl md:grid-cols-2">
        <div className="relative hidden min-h-[620px] bg-[#30231d] md:block">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1000"
            alt="Elegant restaurant table setting"
            className="absolute inset-0 h-full w-full object-cover opacity-50"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#211611] via-[#30231d]/40 to-transparent" />
          <div className="absolute bottom-0 p-10 text-white">
            <span className="text-sm font-bold uppercase tracking-[0.25em] text-orange-300">
              Welcome to QuickBite
            </span>
            <h1 className="mt-5 text-5xl font-black leading-tight">
              Good food.
              <br />
              Great moments.
            </h1>
            <p className="mt-5 max-w-sm leading-7 text-white/75">
              Sign in to discover delicious meals and enjoy a smoother campus
              dining experience.
            </p>
          </div>
        </div>

        <div className="flex items-center px-7 py-12 sm:px-12">
          <div className="w-full">
            <Link
              to="/"
              className="text-sm font-semibold text-[#a94725] hover:underline"
            >
              ← Back to Home
            </Link>

            <div className="mt-10">
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b95732]">
                QUICKBITE ACCOUNT
              </p>
              <h2 className="mt-3 text-3xl font-black text-[#30231d]">
                Welcome back
              </h2>
              <p className="mt-2 text-sm text-[#89786d]">
                Choose your account type to continue.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 rounded-2xl bg-[#f7f0e7] p-1.5">
              <button
                type="button"
                onClick={() => {
                  setAccountType("customer");
                  setError("");
                }}
                className={`rounded-xl py-3 text-sm font-bold transition ${
                  accountType === "customer"
                    ? "bg-[#30231d] text-white shadow-md"
                    : "text-[#766458] hover:text-[#a94725]"
                }`}
              >
                🛍 Customer
              </button>

              
            </div>

            <div className="mt-6 rounded-xl border border-[#f0e3d5] bg-[#fffaf5] p-4">
              <p className="font-bold text-[#49372d]">
                {accountType === "customer" ? "Customer Login" : "Staff Login"}
              </p>
              <p className="mt-1 text-xs leading-5 text-[#89786d]">
                {accountType === "customer"
                  ? "Sign in to browse dishes, place orders and track your food."
                  : "Shared login for authorised Admin and Chef team members."}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-7 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-[#49372d]">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-xl border border-[#eadbca] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#b95732] focus:ring-4 focus:ring-orange-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-[#49372d]">
                  Password
                </label>
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-xl border border-[#eadbca] bg-white px-4 py-3.5 text-sm outline-none transition focus:border-[#b95732] focus:ring-4 focus:ring-orange-100"
                />
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {error}
                </p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-[#a94725] py-4 text-sm font-bold text-white shadow-lg shadow-orange-900/15 transition hover:-translate-y-0.5 hover:bg-[#87371d] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Signing In..." : "Sign In →"}
              </button>
            </form>

            {accountType === "customer" && (
              <p className="mt-7 text-center text-sm text-[#89786d]">
                New to QuickBite?{" "}
                <Link
                  to="/signup"
                  className="font-bold text-[#a94725] hover:underline"
                >
                  Create an account
                </Link>
              </p>
            )}

            <p className="mt-8 text-center text-xs text-[#a8998d]">
              © {new Date().getFullYear()} QuickBite
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

export default Login;
