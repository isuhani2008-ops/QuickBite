
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function StaffSignup() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    staffId: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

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

    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (formData.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/staff-auth/signup",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: formData.name,
            staffId: formData.staffId,
            email: formData.email,
            password: formData.password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Staff registration failed.");
      }

      navigate("/staff-login", {
        state: { signupMessage: data.message },
      });
    } catch (err) {
      setError(err.message || "Unable to connect to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F2E9] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <div className="text-center mb-8">
          <div className="text-4xl mb-3">☕</div>
          <h1 className="text-3xl font-bold text-[#38251B]">
            Staff Registration
          </h1>
          <p className="text-[#6F4933] mt-2">
            Create your individual QuickBite staff account
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-[#38251B] mb-1">
              Full Name
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-[#C8A889] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#A77B59]"
              placeholder="Enter your full name"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#38251B] mb-1">
              Staff ID
            </label>
            <input
              name="staffId"
              value={formData.staffId}
              onChange={handleChange}
              required
              className="w-full border border-[#C8A889] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#A77B59]"
              placeholder="Create or enter your staff ID"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#38251B] mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-[#C8A889] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#A77B59]"
              placeholder="Enter your email"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#38251B] mb-1">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              minLength={8}
              required
              className="w-full border border-[#C8A889] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#A77B59]"
              placeholder="At least 8 characters"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#38251B] mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              minLength={8}
              required
              className="w-full border border-[#C8A889] rounded-lg p-3 outline-none focus:ring-2 focus:ring-[#A77B59]"
              placeholder="Re-enter your password"
            />
          </div>

          <p className="text-xs text-[#6F4933]">
            New registrations receive Chef access. Admin accounts are created
            by an existing Admin.
          </p>

          {error && (
            <p className="text-red-600 text-sm bg-red-50 p-3 rounded-lg">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#38251B] text-white py-3 rounded-lg font-semibold hover:bg-[#6F4933] transition disabled:opacity-60"
          >
            {loading ? "Creating account..." : "Create Staff Account"}
          </button>
        </form>

        <p className="text-center text-sm text-[#6F4933] mt-6">
          Already registered?{" "}
          <Link
            to="/staff-login"
            className="font-bold text-[#38251B] underline underline-offset-4"
          >
            Staff Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default StaffSignup;
