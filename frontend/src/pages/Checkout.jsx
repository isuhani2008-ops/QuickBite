
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

function Checkout() {
  const location = useLocation();
  const navigate = useNavigate();

  const cart = location.state?.cart || [];

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [upiId, setUpiId] = useState("");
  const [selectedApp, setSelectedApp] = useState("Google Pay");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [confirmation, setConfirmation] = useState(null);
  const [specialRequirements, setSpecialRequirements] = useState("");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handlePlaceOrder = async () => {
    setError("");

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    if (specialRequirements.length > 300) {
      setError("Special requirements must be under 300 characters.");
      return;
    }

    // Demo-only validation. Never enter real payment credentials.
    if (paymentMethod === "upi") {
      if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+$/.test(upiId)) {
        setError("Enter a demo UPI ID, such as demo@bank.");
        return;
      }
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Please log in again.");
        return;
      }

      const response = await fetch(
        "http://localhost:5000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            items: cart.map((item) => ({
              id: item.id,
              quantity: item.quantity,
            })),
            paymentMethod,
            specialRequirements: specialRequirements.trim(),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to place order.");
      }

      setConfirmation(data.order);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  // ORDER CONFIRMATION SCREEN
  if (confirmation) {
    return (
      <div className="min-h-screen bg-[#F8F2E9] flex items-center justify-center p-5">
        <div className="bg-white rounded-3xl shadow-xl p-8 max-w-lg w-full text-center">

          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
            <span className="text-5xl text-green-700">✓</span>
          </div>

          <h1 className="text-3xl font-bold text-[#38251B]">
            Your Order is Confirmed!
          </h1>

          <p className="text-gray-600 mt-3">
            Thank you for ordering with QuickBite.
            Your order has been successfully placed.
          </p>

          <div className="bg-[#F8F2E9] rounded-2xl p-5 mt-6 text-left">

            <h2 className="text-lg font-bold text-[#38251B] mb-4">
              Order Details
            </h2>

            <div className="flex justify-between gap-3 mb-3">
              <span className="text-gray-600">Order ID</span>
              <span className="font-semibold text-right break-all">
                {confirmation._id}
              </span>
            </div>

            <div className="flex justify-between mb-3">
              <span className="text-gray-600">Total Amount</span>
              <span className="font-bold">
                ₹{confirmation.totalAmount}
              </span>
            </div>

            <div className="flex justify-between mb-3">
              <span className="text-gray-600">Payment Method</span>
              <span className="font-semibold uppercase">
                {confirmation.paymentMethod}
              </span>
            </div>

            <div className="flex justify-between mb-3">
              <span className="text-gray-600">Payment Status</span>
              <span className="font-semibold capitalize">
                {confirmation.paymentStatus}
              </span>
            </div>

            <div className="flex justify-between mb-3">
              <span className="text-gray-600">Order Status</span>
              <span className="font-semibold capitalize">
                {confirmation.orderStatus}
              </span>
            </div>

            <div className="border-t border-[#C8A889] my-4" />

            <div className="bg-white rounded-xl p-4">
              <p className="font-bold text-[#38251B]">
                Estimated Preparation Time
              </p>

              <p className="text-3xl font-bold text-[#6F4933] mt-2">
                {confirmation.estimatedPrepTimeMinutes || 25} minutes
              </p>

              <p className="text-xs text-gray-500 mt-1">
                Estimated time only. Actual preparation may vary.
              </p>
            </div>

            <div className="mt-5">
              <p className="font-bold text-[#38251B]">
                Special Requirements
              </p>

              <p className="text-gray-600 mt-2 break-words">
                {confirmation.specialRequirements ||
                  "No special requirements added."}
              </p>
            </div>

            {confirmation.paymentMethod === "upi" && (
              <p className="text-xs text-gray-500 mt-5">
                Demo UPI order only. No money was transferred.
                Payment remains pending.
              </p>
            )}

          </div>

          <button
            onClick={() =>
              navigate("/customer-dashboard", {
                state: { activeSection: "My Orders" },
              })
            }
            className="mt-6 w-full rounded-full bg-[#38251B] hover:bg-[#6F4933] text-white py-3 font-bold transition"
          >
            View My Orders
          </button>

          <button
            onClick={() => navigate("/customer-dashboard")}
            className="mt-3 w-full rounded-full border border-[#38251B] text-[#38251B] py-3 font-semibold"
          >
            Back to Dashboard
          </button>

        </div>
      </div>
    );
  }

  // EMPTY CART SCREEN
  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-[#F8F2E9] flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl p-8 text-center shadow-lg">
          <h2 className="text-2xl font-bold text-[#38251B]">
            Your cart is empty
          </h2>

          <button
            onClick={() => navigate("/customer-dashboard")}
            className="mt-5 bg-[#38251B] text-white px-6 py-3 rounded-full"
          >
            Return to Menu
          </button>
        </div>
      </div>
    );
  }

  // CHECKOUT SCREEN
  return (
    <div className="min-h-screen bg-[#F8F2E9] py-10 px-5">
      <div className="max-w-5xl mx-auto">

        <h1 className="text-3xl font-bold text-[#38251B] mb-8">
          QuickBite Checkout
        </h1>

        <div className="grid md:grid-cols-2 gap-8">

          {/* ORDER SUMMARY */}
          <div className="bg-white rounded-2xl shadow-md p-6">

            <h2 className="text-xl font-bold text-[#38251B] mb-5">
              Order Summary
            </h2>

            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between gap-3 py-3 border-b"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>

                <span className="font-semibold">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}

            <div className="flex justify-between font-bold text-xl mt-5">
              <span>Total</span>
              <span>₹{total}</span>
            </div>

            {/* SPECIAL REQUIREMENTS */}
            <div className="mt-7">
              <label className="block font-bold text-[#38251B] mb-2">
                Special Requirements
              </label>

              <textarea
                value={specialRequirements}
                onChange={(e) =>
                  setSpecialRequirements(e.target.value)
                }
                maxLength={300}
                rows={4}
                placeholder="E.g. No onion, less spicy, pack separately..."
                className="w-full border border-[#C8A889] rounded-xl p-3 outline-none focus:border-[#6F4933] resize-none"
              />

              <p className="text-xs text-gray-500 mt-1">
                Optional · {specialRequirements.length}/300 characters
              </p>
            </div>

          </div>

          {/* PAYMENT OPTIONS */}
          <div className="bg-white rounded-2xl shadow-md p-6">

            <h2 className="text-xl font-bold text-[#38251B] mb-5">
              Select Payment Method
            </h2>

            <button
              onClick={() => {
                setPaymentMethod("upi");
                setError("");
              }}
              className={`w-full p-4 rounded-xl border-2 mb-3 text-left ${
                paymentMethod === "upi"
                  ? "border-[#6F4933] bg-[#F8F2E9]"
                  : "border-gray-200"
              }`}
            >
              <span className="font-bold">UPI Payment</span>
              <p className="text-sm text-gray-500">
                Demo payment interface only
              </p>
            </button>

            <button
              onClick={() => {
                setPaymentMethod("cod");
                setError("");
              }}
              className={`w-full p-4 rounded-xl border-2 text-left ${
                paymentMethod === "cod"
                  ? "border-[#6F4933] bg-[#F8F2E9]"
                  : "border-gray-200"
              }`}
            >
              <span className="font-bold">Cash on Delivery</span>
              <p className="text-sm text-gray-500">
                Pay when your order arrives
              </p>
            </button>

            {/* DEMO UPI SECTION */}
            {paymentMethod === "upi" && (
              <div className="mt-6 border-t pt-5">

                <h3 className="font-bold text-[#38251B] text-lg">
                  Demo UPI Payment
                </h3>

                <div className="bg-[#F8F2E9] rounded-xl p-5 mt-4 text-center">

                  <div className="mx-auto w-40 h-40 bg-white border-2 border-dashed border-[#A77B59] rounded-xl flex flex-col items-center justify-center">

                    <span className="text-4xl">▦</span>

                    <span className="font-bold text-sm mt-2">
                      QR Preview
                    </span>

                    <span className="text-xs text-gray-500">
                      Not scannable
                    </span>

                  </div>

                  <p className="text-xs text-gray-500 mt-3">
                    Illustrative QR placeholder only.
                    No payment can be made.
                  </p>

                </div>

                <label className="block font-semibold mt-5 mb-2">
                  Demo UPI ID
                </label>

                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="Example: demo@bank"
                  className="w-full border rounded-xl p-3 outline-none focus:border-[#6F4933]"
                />

                <p className="text-xs text-gray-500 mt-2">
                  Use dummy text only. This field is not sent to the server.
                  Never enter real payment credentials.
                </p>

                <h3 className="font-semibold mt-5 mb-3">
                  Choose a Demo App
                </h3>

                <div className="grid grid-cols-3 gap-2">

                  {["Google Pay", "PhonePe", "Paytm"].map((app) => (
                    <button
                      key={app}
                      onClick={() => setSelectedApp(app)}
                      className={`p-3 rounded-xl border text-sm ${
                        selectedApp === app
                          ? "border-[#6F4933] bg-[#F8F2E9] font-bold"
                          : "border-gray-200"
                      }`}
                    >
                      {app}
                    </button>
                  ))}

                </div>

                <p className="text-xs text-gray-500 mt-3">
                  Selected demo app: {selectedApp}
                </p>

              </div>
            )}

            {/* ERROR MESSAGE */}
            {error && (
              <p className="text-red-600 bg-red-50 rounded-lg p-3 mt-4 text-sm">
                {error}
              </p>
            )}

            {/* PLACE ORDER */}
            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="mt-6 w-full bg-[#38251B] hover:bg-[#6F4933] disabled:opacity-50 text-white rounded-full py-3 font-bold transition"
            >
              {loading
                ? "Processing..."
                : paymentMethod === "upi"
                ? `Simulate Demo Order · ₹${total}`
                : `Place Order · ₹${total}`}
            </button>

          </div>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
