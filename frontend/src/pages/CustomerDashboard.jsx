
import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import FoodMenu from "../components/FoodMenu";

// Featured dishes use the same IDs as backend/data/menu.js.
const featuredDishes = [
  {
    id: 1,
    name: "Classic French Fries",
    price: 60,
    time: 15,
    category: "Snacks",
    image: "/images/food/frenchfries.jpg",
  },
  {
    id: 2,
    name: "Crispy Veg Burger",
    price: 99,
    time: 12,
    category: "Snacks",
    image: "/images/food/Veg-Burger-Cover-Image.jpg",
  },
  {
    id: 8,
    name: "Veg Momos",
    price: 99,
    time: 15,
    category: "Snacks",
    image: "/images/food/vegmomos.jpg",
  },
  {
    id: 4,
    name: "Paneer Tikka",
    price: 149,
    time: 18,
    category: "Snacks",
    image: "/images/food/Paneer-Tikka-Featured-1.jpg",
  },
  {
    id: 11,
    name: "Dal Tadka",
    price: 149,
    time: 20,
    category: "Main Course",
    image: "/images/food/Dal-Tadka-1-2.jpg",
  },
  {
    id: 12,
    name: "Paneer Butter Masala",
    price: 229,
    time: 25,
    category: "Main Course",
    image: "/images/food/Paneer-Butter-Masala.jpg",
  },
  {
    id: 17,
    name: "Veg Biryani",
    price: 179,
    time: 20,
    category: "Main Course",
    image: "/images/food/Vegetable-Dum-Biryani-5.jpg",
  },
  {
    id: 19,
    name: "Masala Dosa",
    price: 119,
    time: 15,
    category: "Main Course",
    image: "/images/food/masaladosa.jpg",
  },
  {
    id: 21,
    name: "Mango Shake",
    price: 89,
    time: 5,
    category: "Beverages",
    image: "/images/food/mango-milkshake2.webp",
  },
  {
    id: 22,
    name: "Cappuccino",
    price: 120,
    time: 5,
    category: "Beverages",
    image: "/images/food/cappuccino.webp",
  },
  {
    id: 23,
    name: "Cold Coffee",
    price: 110,
    time: 5,
    category: "Beverages",
    image:
      "https://mytastycurry.com/wp-content/uploads/2020/04/Cafe-style-cold-coffee-with-icecream.jpg",
  },
  {
    id: 30,
    name: "Oreo Shake",
    price: 139,
    time: 6,
    category: "Beverages",
    image:
      "https://bellyfull.net/wp-content/uploads/2020/07/Oreo-Milkshake-blog-3.jpg",
  },
  {
    id: 31,
    name: "Gulab Jamun",
    price: 79,
    time: 5,
    category: "Desserts",
    image: "/images/food/Gulab-Jamun.png",
  },
  {
    id: 32,
    name: "Chocolate Lava Cake",
    price: 99,
    time: 10,
    category: "Desserts",
    image: "/images/food/Chocolate-Lava-Cakes-10.jpg",
  },
  {
    id: 37,
    name: "Strawberry Cheesecake",
    price: 149,
    time: 3,
    category: "Desserts",
    image:
      "https://www.piesandtacos.com/wp-content/uploads/2025/09/Strawberry-Cheesecake-55-scaled.jpg",
  },
  {
    id: 33,
    name: "Vanilla Ice Cream",
    price: 50,
    time: 2,
    category: "Desserts",
    image: "/images/food/classic-vanilla-ice-cream.jpg",
  },
];

const categories = [
  { name: "All", icon: "🍽️" },
  { name: "Snacks", icon: "🍟" },
  { name: "Main Course", icon: "🍛" },
  { name: "Beverages", icon: "🥤" },
  { name: "Desserts", icon: "🍰" },
];

const navigation = [
  { name: "Dashboard", icon: "⌂" },
  { name: "Menu", icon: "☷" },
  { name: "Cart", icon: "🛒" },
  { name: "My Orders", icon: "▤" },
  { name: "Order Tracking", icon: "◷" },
  { name: "Profile", icon: "♙" },
  { name: "Offers", icon: "✧" },
];

const orderSteps = [
  { status: "placed", label: "Order Placed", icon: "✓" },
  { status: "accepted", label: "Order Accepted", icon: "✓" },
  { status: "preparing", label: "Preparing", icon: "🍳" },
  { status: "ready", label: "Ready for Pickup", icon: "📦" },
  { status: "completed", label: "Completed", icon: "✓" },
];

function CustomerDashboard() {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeSection, setActiveSection] = useState(
    location.state?.activeSection || "Dashboard"
  );

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState([]);

  const [customerName] = useState(
    localStorage.getItem("customerName") || "Food Lover"
  );

  const [orders, setOrders] = useState([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [ordersError, setOrdersError] = useState("");
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  // Keep the selected section in sync when returning from checkout.
  useEffect(() => {
    if (location.state?.activeSection) {
      setActiveSection(location.state.activeSection);
    }
  }, [location.state]);

  // Fetch orders belonging to the currently logged-in customer.
  const fetchMyOrders = async () => {
    try {
      setOrdersLoading(true);
      setOrdersError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Please log in again to view your orders.");
      }

      const response = await fetch(
        "http://localhost:5000/api/orders/my-orders",
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load your orders.");
      }

      const fetchedOrders = data.orders || [];

      setOrders(fetchedOrders);

      // Select the newest order if no order has been selected yet.
      setSelectedOrderId((previousId) => {
        if (
          previousId &&
          fetchedOrders.some((order) => order._id === previousId)
        ) {
          return previousId;
        }

        return fetchedOrders[0]?._id || null;
      });
    } catch (error) {
      setOrdersError(error.message || "Something went wrong.");
    } finally {
      setOrdersLoading(false);
    }
  };

  useEffect(() => {
    fetchMyOrders();
  }, []);

  const selectedOrder = orders.find(
    (order) => order._id === selectedOrderId
  );

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const filteredDishes = useMemo(() => {
    return featuredDishes.filter((dish) => {
      const matchesCategory =
        activeCategory === "All" ||
        dish.category === activeCategory;

      const matchesSearch = dish.name
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, search]);

  const addToCart = (dish) => {
    setCart((previousCart) => {
      const existingItem = previousCart.find(
        (item) => item.id === dish.id
      );

      if (existingItem) {
        return previousCart.map((item) =>
          item.id === dish.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...previousCart, { ...dish, quantity: 1 }];
    });
  };

  const decreaseQuantity = (id) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleLogout = () => {
    localStorage.removeItem("customerName");
    localStorage.removeItem("token");
    localStorage.removeItem("staffName");
    localStorage.removeItem("staffRole");

    navigate("/login");
  };

  const formatDate = (date) => {
    if (!date) return "Date unavailable";

    return new Date(date).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const getStatusLabel = (status) => {
    const labels = {
      placed: "Order Placed",
      accepted: "Accepted",
      preparing: "Preparing",
      ready: "Ready for Pickup",
      completed: "Completed",
      cancelled: "Cancelled",
    };

    return labels[status] || status;
  };

  const FoodCard = ({ dish }) => (
    <article className="group overflow-hidden rounded-[1.5rem] border border-[#E8D9C9] bg-white shadow-[0_5px_20px_rgba(56,37,27,0.04)] transition duration-300 hover:-translate-y-1.5 hover:shadow-[0_16px_35px_rgba(56,37,27,0.13)]">
      <div className="relative h-48 overflow-hidden bg-[#E9D9C7]">
        <img
          src={dish.image}
          alt={dish.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = "none";
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />

        <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-[#38251B]/85 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md">
          {dish.category}
        </span>

        <span className="absolute bottom-3 right-3 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#38251B] shadow">
          ◷ {dish.time} min
        </span>
      </div>

      <div className="p-5">
        <h3 className="font-serif text-xl font-bold text-[#38251B]">
          {dish.name}
        </h3>

        <div className="mt-5 flex items-center justify-between">
          <span className="text-2xl font-extrabold text-[#70452E]">
            ₹{dish.price}
          </span>

          <button
            onClick={() => addToCart(dish)}
            className="rounded-full bg-[#38251B] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#A77B59] active:scale-95"
          >
            + Add
          </button>
        </div>
      </div>
    </article>
  );

  const SectionHeading = ({ eyebrow, title, description }) => (
    <div className="mb-7">
      <p className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-[#A77B59]">
        {eyebrow}
      </p>

      <h2 className="mt-2 font-serif text-3xl font-bold text-[#38251B] sm:text-4xl">
        {title}
      </h2>

      {description && (
        <p className="mt-2 text-sm leading-relaxed text-[#8A715D]">
          {description}
        </p>
      )}
    </div>
  );

  const StatCard = ({ icon, label, value, description }) => (
    <div className="group rounded-2xl border border-[#E9DCCD] bg-white p-5 shadow-[0_5px_20px_rgba(56,37,27,0.035)] transition hover:-translate-y-1 hover:shadow-lg">
      <div className="flex items-center justify-between">
        <span className="text-2xl">{icon}</span>
        <span className="h-9 w-9 rounded-full bg-[#F8F2E9] transition group-hover:bg-[#E9D9C7]" />
      </div>

      <p className="mt-5 text-sm font-medium text-[#8A715D]">
        {label}
      </p>

      <p className="mt-1 text-3xl font-extrabold text-[#38251B]">
        {value}
      </p>

      <p className="mt-1 text-xs text-[#A99583]">
        {description}
      </p>
    </div>
  );

  const OrderCard = ({ order }) => (
    <article className="rounded-2xl border border-[#E8D9C9] bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs text-[#96765D]">
            Order ID
          </p>
          <p className="mt-1 break-all font-bold">
            #{order._id}
          </p>
          <p className="mt-1 text-xs text-[#96765D]">
            {formatDate(order.createdAt)}
          </p>
        </div>

        <span className="rounded-full bg-[#F3E8DA] px-3 py-1.5 text-xs font-bold text-[#70452E]">
          {getStatusLabel(order.orderStatus)}
        </span>
      </div>

      <div className="my-4 border-t border-[#E9DCCD]" />

      <div className="space-y-2">
        {(order.items || []).map((item, index) => (
          <div
            key={`${item.name}-${index}`}
            className="flex justify-between gap-3 text-sm"
          >
            <span className="text-[#80654F]">
              {item.name} × {item.quantity}
            </span>
            <span className="font-semibold">
              ₹{item.price * item.quantity}
            </span>
          </div>
        ))}
      </div>

      <div className="my-4 border-t border-[#E9DCCD]" />

      <div className="flex flex-wrap justify-between gap-2">
        <span className="font-bold">Total Amount</span>
        <span className="text-lg font-extrabold text-[#70452E]">
          ₹{order.totalAmount}
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 text-xs text-[#80654F]">
        <p>
          Payment:{" "}
          <strong className="uppercase text-[#38251B]">
            {order.paymentMethod}
          </strong>
        </p>
        <p>
          Payment status:{" "}
          <strong className="capitalize text-[#38251B]">
            {order.paymentStatus}
          </strong>
        </p>
        <p>
          Preparation:{" "}
          <strong className="text-[#38251B]">
            {order.estimatedPrepTimeMinutes || 25} min
          </strong>
        </p>
      </div>

      {order.specialRequirements && (
        <p className="mt-3 rounded-xl bg-[#F8F2E9] p-3 text-xs text-[#80654F]">
          <strong>Special requirements:</strong>{" "}
          {order.specialRequirements}
        </p>
      )}

      <button
        onClick={() => {
          setSelectedOrderId(order._id);
          setActiveSection("Order Tracking");
        }}
        className="mt-5 w-full rounded-full bg-[#38251B] py-3 text-sm font-bold text-white transition hover:bg-[#70452E]"
      >
        Track This Order →
      </button>
    </article>
  );

  const OrderTracking = () => {
    if (!selectedOrder) {
      return (
        <div className="rounded-3xl border border-[#E8D9C9] bg-white p-8 text-center shadow-sm">
          <p className="text-5xl">📦</p>
          <h3 className="mt-4 font-serif text-2xl font-bold">
            No order selected
          </h3>
          <p className="mt-2 text-[#80654F]">
            Place an order or select an existing order from My Orders.
          </p>
          <button
            onClick={() => setActiveSection("My Orders")}
            className="mt-6 rounded-full bg-[#38251B] px-7 py-3 font-bold text-white hover:bg-[#70452E]"
          >
            View My Orders
          </button>
        </div>
      );
    }

    const currentStep = orderSteps.findIndex(
      (step) => step.status === selectedOrder.orderStatus
    );

    const isCancelled = selectedOrder.orderStatus === "cancelled";

    return (
      <div className="rounded-3xl border border-[#E8D9C9] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs text-[#96765D]">
              Tracking order
            </p>
            <h3 className="mt-1 break-all font-bold">
              #{selectedOrder._id}
            </h3>
            <p className="mt-2 text-sm text-[#80654F]">
              Placed on {formatDate(selectedOrder.createdAt)}
            </p>
          </div>

          <span className="rounded-full bg-[#F3E8DA] px-4 py-2 text-sm font-bold text-[#70452E]">
            {getStatusLabel(selectedOrder.orderStatus)}
          </span>
        </div>

        <div className="my-6 border-t border-[#E9DCCD]" />

        {isCancelled ? (
          <div className="rounded-2xl bg-red-50 p-5 text-center">
            <p className="text-3xl">⚠️</p>
            <h4 className="mt-2 font-bold text-red-800">
              This order was cancelled
            </h4>
            <p className="mt-1 text-sm text-red-700">
              Please contact the canteen staff if you need more information.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {orderSteps.map((step, index) => {
              const isComplete =
                currentStep >= 0 && index <= currentStep;

              return (
                <div key={step.status} className="flex items-center gap-4">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold ${
                      isComplete
                        ? "bg-[#70452E] text-white"
                        : "bg-[#F3E8DA] text-[#96765D]"
                    }`}
                  >
                    {step.icon}
                  </div>

                  <div>
                    <p
                      className={`font-semibold ${
                        isComplete
                          ? "text-[#38251B]"
                          : "text-[#A99583]"
                      }`}
                    >
                      {step.label}
                    </p>

                    {index === currentStep && (
                      <p className="mt-1 text-xs text-[#A77B59]">
                        Current order status
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-7 rounded-2xl bg-[#F8F2E9] p-5">
          <p className="text-sm text-[#80654F]">
            Estimated preparation time
          </p>
          <p className="mt-1 text-2xl font-extrabold text-[#38251B]">
            {selectedOrder.estimatedPrepTimeMinutes || 25} minutes
          </p>
          <p className="mt-2 text-xs text-[#96765D]">
            This is an estimate and may change depending on the canteen's workload.
          </p>
        </div>

        <button
          onClick={fetchMyOrders}
          disabled={ordersLoading}
          className="mt-5 rounded-full border border-[#C8A889] px-6 py-3 text-sm font-bold text-[#70452E] transition hover:bg-[#F8F2E9] disabled:opacity-50"
        >
          {ordersLoading ? "Refreshing..." : "↻ Refresh Order Status"}
        </button>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#F8F2E9] text-[#38251B]">
      {/* HEADER */}
      <header className="sticky top-0 z-40 border-b border-[#795B46]/40 bg-[#38251B]/95 text-white shadow-lg backdrop-blur-xl">
        <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
          <div>
            <h1 className="font-serif text-2xl font-bold tracking-wide sm:text-3xl">
              QuickBite<span className="text-[#D8B38D]">.</span>
            </h1>
            <p className="mt-0.5 text-[9px] font-semibold uppercase tracking-[0.25em] text-[#D8BDA4]">
              Campus Food Corner
            </p>
          </div>

          <div className="hidden max-w-md flex-1 md:block">
            <button
              onClick={() => setActiveSection("Menu")}
              className="w-full rounded-full border border-[#A77B59]/70 bg-white/10 px-5 py-3 text-left text-sm text-[#E9D9C7] transition hover:bg-white/15"
            >
              <span className="mr-2">⌕</span>
              Search and discover delicious food...
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveSection("Cart")}
              className="relative rounded-full border border-[#A77B59]/50 bg-[#6F4933] px-4 py-2.5 transition hover:bg-[#A77B59]"
              aria-label="Open cart"
            >
              🛒
              {cartCount > 0 && (
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#D8A36D] text-xs font-bold text-[#38251B]">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveSection("Profile")}
              className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#D8B38D] bg-[#E9D9C7] font-bold text-[#38251B] transition hover:scale-105"
              aria-label="Open profile"
            >
              {customerName.charAt(0).toUpperCase()}
            </button>
          </div>
        </div>
      </header>

      <div className="flex min-h-[calc(100vh-73px)] flex-col md:flex-row">
        {/* SIDEBAR */}
        <aside className="w-full shrink-0 bg-[#38251B] p-4 text-white md:sticky md:top-[73px] md:h-[calc(100vh-73px)] md:w-64 md:overflow-y-auto md:p-6">
          <div className="mb-8 hidden rounded-2xl border border-[#795B46] bg-gradient-to-br from-[#523A2A] to-[#402B20] p-4 shadow-inner md:block">
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#D8B38D] font-serif text-xl font-bold text-[#38251B]">
              {customerName.charAt(0).toUpperCase()}
            </div>

            <p className="mt-4 text-[10px] uppercase tracking-[0.2em] text-[#C8A889]">
              Welcome back
            </p>

            <p className="mt-1 font-bold">{customerName}</p>

            <p className="mt-1 text-xs text-[#D8BDA4]">
              Customer Account
            </p>
          </div>

          <p className="mb-3 hidden px-3 text-[10px] font-bold uppercase tracking-[0.25em] text-[#A77B59] md:block">
            Workspace
          </p>

          <nav className="flex gap-2 overflow-x-auto pb-1 md:flex-col">
            {navigation.map((item) => (
              <button
                key={item.name}
                onClick={() => setActiveSection(item.name)}
                className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition duration-200 ${
                  activeSection === item.name
                    ? "bg-[#D8B38D] text-[#38251B] shadow-lg"
                    : "text-[#E9D9C7] hover:bg-[#563C2C]"
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                {item.name}

                {item.name === "Cart" && cartCount > 0 && (
                  <span className="ml-auto rounded-full bg-[#A77B59] px-2 py-0.5 text-xs text-white">
                    {cartCount}
                  </span>
                )}

                {item.name === "My Orders" && orders.length > 0 && (
                  <span className="ml-auto rounded-full bg-[#A77B59] px-2 py-0.5 text-xs text-white">
                    {orders.length}
                  </span>
                )}
              </button>
            ))}
          </nav>

          <div className="mt-8 hidden rounded-2xl border border-[#795B46] bg-[#4A3225] p-4 md:block">
            <p className="text-xs font-bold text-[#D8B38D]">
              A little food happiness
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#E9D9C7]">
              Fresh campus favourites, made for your day.
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="mt-5 hidden w-full rounded-xl border border-[#795B46] px-4 py-3 text-left text-sm text-[#E9D9C7] transition hover:bg-[#563C2C] md:block"
          >
            ↪ Log Out
          </button>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1 p-5 sm:p-8 lg:p-10">
          {/* DASHBOARD */}
          {activeSection === "Dashboard" && (
            <>
              <section className="relative mb-10 min-h-[340px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#70452E] via-[#4B3022] to-[#291B14] shadow-[0_20px_50px_rgba(56,37,27,0.2)]">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(216,179,141,0.25),transparent_35%)]" />

                <div className="relative z-10 flex min-h-[340px] items-center p-7 sm:p-10 lg:p-12">
                  <div className="max-w-xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#D8B38D]/40 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[0.25em] text-[#E9D9C7] backdrop-blur-md">
                      <span className="text-[#D8B38D]">✦</span>
                      Good food, good mood
                    </div>

                    <h2 className="mt-6 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
                      Hello,{" "}
                      <span className="text-[#D8B38D]">
                        {customerName}!
                      </span>
                    </h2>

                    <p className="mt-5 max-w-md text-sm leading-7 text-[#E9D9C7] sm:text-base">
                      Your campus cravings deserve something special.
                      Discover freshly prepared favourites and make
                      your day a little more delicious.
                    </p>

                    <div className="mt-8 flex flex-wrap gap-3">
                      <button
                        onClick={() => setActiveSection("Menu")}
                        className="rounded-full bg-[#E9D9C7] px-7 py-3.5 text-sm font-extrabold text-[#38251B] shadow-lg transition hover:-translate-y-1 hover:bg-white"
                      >
                        Explore Menu →
                      </button>

                      <button
                        onClick={() => setActiveSection("Offers")}
                        className="rounded-full border border-[#D8B38D]/60 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                      >
                        View Offers
                      </button>
                    </div>
                  </div>

                  <div className="absolute -right-10 top-0 hidden h-full w-[48%] lg:block">
                    <div className="absolute right-10 top-10 h-72 w-72 rounded-full border border-[#D8B38D]/20" />
                    <div className="absolute right-20 top-20 h-52 w-52 rounded-full border border-[#D8B38D]/20" />

                    <img
                      src="/images/food/Paneer-Butter-Masala.jpg"
                      alt="Featured QuickBite dish"
                      className="absolute right-4 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full border-[8px] border-[#D8B38D]/40 object-cover shadow-2xl"
                    />
                  </div>
                </div>
              </section>

              <SectionHeading
                eyebrow="Your QuickBite overview"
                title="Your little corner"
                description="Everything you need, all in one place."
              />

              <div className="mb-12 grid grid-cols-2 gap-4 xl:grid-cols-4">
                <StatCard
                  icon="🛒"
                  label="Cart Items"
                  value={cartCount}
                  description="Items in your cart"
                />

                <StatCard
                  icon="₹"
                  label="Cart Total"
                  value={`₹${cartTotal}`}
                  description="Your current selection"
                />

                <StatCard
                  icon="📦"
                  label="Total Orders"
                  value={orders.length}
                  description="Your order history"
                />

                <StatCard
                  icon="🍽️"
                  label="Food Choices"
                  value="40+"
                  description="Dishes to explore"
                />
              </div>

              <section className="mb-12 overflow-hidden rounded-[1.8rem] border border-[#E5D2BD] bg-gradient-to-r from-[#E9D9C7] to-[#F5EBDD] shadow-sm">
                <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[1fr_220px]">
                  <div>
                    <p className="text-[10px] font-extrabold uppercase tracking-[0.25em] text-[#A77B59]">
                      ✦ The chef's recommendation
                    </p>

                    <h2 className="mt-3 font-serif text-3xl font-bold text-[#38251B]">
                      Today's Special
                    </h2>

                    <p className="mt-3 max-w-lg text-sm leading-6 text-[#80654F]">
                      Treat yourself to something delicious.
                      Discover our handpicked campus favourite,
                      prepared fresh for you.
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <div>
                        <p className="font-serif text-xl font-bold">
                          Paneer Butter Masala
                        </p>
                        <p className="mt-1 text-lg font-extrabold text-[#70452E]">
                          ₹229
                        </p>
                      </div>

                      <button
                        onClick={() => addToCart(featuredDishes[5])}
                        className="rounded-full bg-[#38251B] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#70452E]"
                      >
                        Add to Cart +
                      </button>
                    </div>
                  </div>

                  <img
                    src="/images/food/Paneer-Butter-Masala.jpg"
                    alt="Paneer Butter Masala"
                    className="h-48 w-full rounded-2xl object-cover shadow-lg md:h-44"
                  />
                </div>
              </section>

              <SectionHeading
                eyebrow="Made easy for you"
                title="Quick Access"
                description="Jump straight to what you need."
              />

              <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {[
                  {
                    title: "My Cart",
                    description: "Review your selected food",
                    icon: "🛒",
                    action: "Cart",
                  },
                  {
                    title: "My Orders",
                    description: "See your order history",
                    icon: "📦",
                    action: "My Orders",
                  },
                  {
                    title: "Special Offers",
                    description: "Explore QuickBite deals",
                    icon: "🎁",
                    action: "Offers",
                  },
                ].map((item) => (
                  <button
                    key={item.title}
                    onClick={() => setActiveSection(item.action)}
                    className="group flex items-center gap-4 rounded-2xl border border-[#E8D9C9] bg-white p-5 text-left shadow-sm transition hover:-translate-y-1 hover:border-[#C8A889] hover:shadow-lg"
                  >
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#F3E8DA] text-2xl transition group-hover:bg-[#E9D9C7]">
                      {item.icon}
                    </span>

                    <span>
                      <span className="block font-serif text-lg font-bold">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-xs text-[#8A715D]">
                        {item.description}
                      </span>
                    </span>

                    <span className="ml-auto text-lg text-[#A77B59]">
                      →
                    </span>
                  </button>
                ))}
              </div>

              <SectionHeading
                eyebrow="Explore by taste"
                title="Find Your Craving"
                description="A little something for every mood."
              />

              <div className="mb-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
                {categories.slice(1).map((category) => (
                  <button
                    key={category.name}
                    onClick={() => {
                      setActiveCategory(category.name);
                      setActiveSection("Menu");
                    }}
                    className="group rounded-2xl border border-[#E8D9C9] bg-white p-5 text-center transition hover:-translate-y-1 hover:border-[#C8A889] hover:bg-[#FDF9F3] hover:shadow-lg"
                  >
                    <span className="text-4xl">
                      {category.icon}
                    </span>
                    <p className="mt-3 font-serif font-bold text-[#38251B]">
                      {category.name}
                    </p>
                    <p className="mt-1 text-xs text-[#96765D]">
                      Explore collection →
                    </p>
                  </button>
                ))}
              </div>

              <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
                <SectionHeading
                  eyebrow="Handpicked favourites"
                  title="Popular Picks"
                  description="A few delicious choices to get you started."
                />

                <button
                  onClick={() => {
                    setActiveCategory("All");
                    setActiveSection("Menu");
                  }}
                  className="mb-7 text-sm font-bold text-[#70452E] transition hover:text-[#A77B59] hover:underline"
                >
                  View Full Menu →
                </button>
              </div>

              <div className="mb-12 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {featuredDishes.slice(0, 3).map((dish) => (
                  <FoodCard key={dish.id} dish={dish} />
                ))}
              </div>

              <section className="relative overflow-hidden rounded-[1.8rem] bg-gradient-to-r from-[#38251B] to-[#70452E] p-7 text-white shadow-xl sm:p-9">
                <div className="relative z-10 max-w-lg">
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#D8B38D]">
                    A little something special
                  </p>

                  <h2 className="mt-3 font-serif text-3xl font-bold">
                    Make your break delicious.
                  </h2>

                  <p className="mt-3 text-sm leading-6 text-[#E9D9C7]">
                    Take a moment, explore the menu and find your
                    next campus favourite.
                  </p>

                  <button
                    onClick={() => setActiveSection("Menu")}
                    className="mt-6 rounded-full bg-[#E9D9C7] px-6 py-3 text-sm font-bold text-[#38251B] transition hover:bg-white"
                  >
                    Discover More →
                  </button>
                </div>
              </section>
            </>
          )}

          {/* FULL MENU */}
          {activeSection === "Menu" && (
            <>
              <SectionHeading
                eyebrow="Freshly prepared"
                title="Explore Our Menu"
                description="Discover all your campus favourites in one place."
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search featured dishes..."
                className="mb-5 w-full rounded-xl border border-[#D8C2AC] bg-white px-5 py-3 outline-none transition focus:border-[#70452E] sm:max-w-md"
              />

              <div className="mb-6 flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category.name}
                    onClick={() => setActiveCategory(category.name)}
                    className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                      activeCategory === category.name
                        ? "bg-[#38251B] text-white shadow-md"
                        : "border border-[#C8A889] bg-white text-[#70452E] hover:bg-[#E9D9C7]"
                    }`}
                  >
                    {category.icon} {category.name}
                  </button>
                ))}
              </div>

              <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                {filteredDishes.map((dish) => (
                  <FoodCard key={dish.id} dish={dish} />
                ))}
              </div>

              {filteredDishes.length === 0 && (
                <p className="rounded-2xl bg-white p-8 text-center text-[#80654F]">
                  No featured dishes match your search.
                </p>
              )}

              <div className="mt-8 border-t border-[#E2D1BE] pt-8">
                <h3 className="mb-4 font-serif text-2xl font-bold">
                  Complete Canteen Menu
                </h3>
                <p className="mb-5 text-sm text-[#80654F]">
                  Browse all available dishes below.
                </p>
                <FoodMenu onAddToCart={addToCart} />
              </div>
            </>
          )}

          {/* CART */}
          {activeSection === "Cart" && (
            <>
              <SectionHeading
                eyebrow="Your selection"
                title="My Cart"
                description="Review your items before ordering."
              />

              {cart.length === 0 ? (
                <div className="rounded-3xl border border-[#E8D9C9] bg-white p-10 text-center shadow-sm">
                  <p className="text-5xl">🛒</p>
                  <h3 className="mt-4 font-serif text-2xl font-bold">
                    Your cart is empty
                  </h3>
                  <p className="mt-2 text-[#80654F]">
                    Explore the menu and add something delicious!
                  </p>
                  <button
                    onClick={() => setActiveSection("Menu")}
                    className="mt-6 rounded-full bg-[#38251B] px-7 py-3 font-bold text-white transition hover:bg-[#70452E]"
                  >
                    Browse Menu
                  </button>
                </div>
              ) : (
                <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div
                        key={item.id}
                        className="flex flex-wrap items-center gap-4 rounded-2xl border border-[#E8D9C9] bg-white p-5 shadow-sm"
                      >
                        <div className="h-20 w-20 overflow-hidden rounded-xl bg-[#E9D9C7]">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="h-full w-full object-cover"
                          />
                        </div>

                        <div className="min-w-0 flex-1">
                          <h3 className="font-bold">{item.name}</h3>
                          <p className="mt-1 text-sm text-[#80654F]">
                            ₹{item.price} each
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => decreaseQuantity(item.id)}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#E9D9C7] font-bold"
                          >
                            −
                          </button>

                          <span className="font-bold">
                            {item.quantity}
                          </span>

                          <button
                            onClick={() => addToCart(item)}
                            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#70452E] font-bold text-white"
                          >
                            +
                          </button>
                        </div>

                        <p className="w-20 text-right font-bold">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="h-fit rounded-3xl border border-[#D8C2AC] bg-[#E9D9C7] p-6">
                    <h3 className="font-serif text-xl font-bold">
                      Order Summary
                    </h3>

                    <div className="mt-6 flex justify-between text-sm">
                      <span>Items</span>
                      <span>{cartCount}</span>
                    </div>

                    <div className="mt-3 flex justify-between text-sm">
                      <span>Subtotal</span>
                      <span>₹{cartTotal}</span>
                    </div>

                    <div className="my-5 border-t border-[#C8A889]" />

                    <div className="flex justify-between text-xl font-bold">
                      <span>Total</span>
                      <span>₹{cartTotal}</span>
                    </div>

                    <button
                      onClick={() =>
                        navigate("/checkout", {
                          state: { cart },
                        })
                      }
                      className="mt-6 w-full rounded-full bg-[#38251B] py-3 font-bold text-white transition hover:bg-[#70452E]"
                    >
                      Proceed to Checkout →
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {/* MY ORDERS */}
          {activeSection === "My Orders" && (
            <>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <SectionHeading
                  eyebrow="Order history"
                  title="My Orders"
                  description="Your current and previous orders."
                />

                <button
                  onClick={fetchMyOrders}
                  disabled={ordersLoading}
                  className="mb-7 rounded-full border border-[#C8A889] px-5 py-2.5 text-sm font-bold text-[#70452E] transition hover:bg-[#E9D9C7] disabled:opacity-50"
                >
                  {ordersLoading ? "Loading..." : "↻ Refresh"}
                </button>
              </div>

              {ordersError && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {ordersError}
                </div>
              )}

              {ordersLoading && orders.length === 0 ? (
                <div className="rounded-3xl border border-[#E8D9C9] bg-white p-10 text-center">
                  Loading your orders...
                </div>
              ) : orders.length === 0 ? (
                <div className="rounded-3xl border border-[#E8D9C9] bg-white p-10 text-center shadow-sm">
                  <p className="text-5xl">📦</p>
                  <h3 className="mt-4 font-serif text-2xl font-bold">
                    No orders yet
                  </h3>
                  <p className="mt-2 text-[#80654F]">
                    Your placed orders will appear here.
                  </p>
                  <button
                    onClick={() => setActiveSection("Menu")}
                    className="mt-6 rounded-full bg-[#38251B] px-7 py-3 font-bold text-white transition hover:bg-[#70452E]"
                  >
                    Explore Menu
                  </button>
                </div>
              ) : (
                <div className="grid gap-5 xl:grid-cols-2">
                  {orders.map((order) => (
                    <OrderCard key={order._id} order={order} />
                  ))}
                </div>
              )}
            </>
          )}

          {/* ORDER TRACKING */}
          {activeSection === "Order Tracking" && (
            <>
              <SectionHeading
                eyebrow="Stay updated"
                title="Order Tracking"
                description="Follow your food preparation progress."
              />

              {ordersError && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {ordersError}
                </div>
              )}

              {ordersLoading && orders.length === 0 ? (
                <div className="rounded-3xl border border-[#E8D9C9] bg-white p-8 text-center">
                  Loading order details...
                </div>
              ) : (
                <>
                  {orders.length > 1 && (
                    <div className="mb-5">
                      <label className="mb-2 block text-sm font-semibold">
                        Select an order to track
                      </label>

                      <select
                        value={selectedOrderId || ""}
                        onChange={(event) =>
                          setSelectedOrderId(event.target.value)
                        }
                        className="w-full rounded-xl border border-[#D8C2AC] bg-white px-4 py-3 outline-none sm:max-w-lg"
                      >
                        {orders.map((order) => (
                          <option key={order._id} value={order._id}>
                            {`Order #${order._id} — ${getStatusLabel(order.orderStatus)}`}
                          </option>
                        ))}
                      </select>
                    </div>
                  )}

                  <OrderTracking />
                </>
              )}
            </>
          )}

          {/* PROFILE */}
          {activeSection === "Profile" && (
            <>
              <SectionHeading
                eyebrow="Your account"
                title="My Profile"
                description="Your QuickBite customer account."
              />

              <div className="max-w-xl rounded-3xl border border-[#E8D9C9] bg-white p-8 shadow-sm">
                <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full border-4 border-[#E9D9C7] bg-[#38251B] text-3xl font-bold text-white">
                  {customerName.charAt(0).toUpperCase()}
                </div>

                <label className="text-sm font-semibold">
                  Customer Name
                </label>

                <p className="mb-5 mt-2 rounded-xl bg-[#F8F2E9] p-4">
                  {customerName}
                </p>

                <div className="mb-5 grid grid-cols-2 gap-4">
                  <div className="rounded-xl bg-[#F8F2E9] p-4">
                    <p className="text-xs text-[#80654F]">
                      Total Orders
                    </p>
                    <p className="mt-1 text-2xl font-bold">
                      {orders.length}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F8F2E9] p-4">
                    <p className="text-xs text-[#80654F]">
                      Cart Items
                    </p>
                    <p className="mt-1 text-2xl font-bold">
                      {cartCount}
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-6 text-[#80654F]">
                  Your account details are connected to your registered
                  customer profile. You can view your order history
                  and track your orders from this dashboard.
                </p>

                <button
                  onClick={handleLogout}
                  className="mt-6 rounded-full border border-[#C8A889] px-6 py-3 text-sm font-bold text-[#70452E] transition hover:bg-[#F8F2E9]"
                >
                  Log Out
                </button>
              </div>
            </>
          )}

          {/* OFFERS */}
          {activeSection === "Offers" && (
            <>
              <SectionHeading
                eyebrow="Something special"
                title="Offers & Deals"
                description="Discover special QuickBite promotions."
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#70452E] to-[#38251B] p-8 text-white shadow-lg">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#E9D9C7]">
                    QuickBite Special
                  </p>

                  <h3 className="mt-4 font-serif text-3xl font-bold">
                    Delicious deals
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#E9D9C7]">
                    Keep an eye out for upcoming campus offers.
                  </p>

                  <span className="absolute -bottom-5 -right-2 text-8xl opacity-10">
                    ✨
                  </span>
                </div>

                <div className="relative overflow-hidden rounded-3xl border border-[#DCC8B3] bg-gradient-to-br from-[#F0E3D3] to-[#E9D9C7] p-8">
                  <p className="text-xs uppercase tracking-[0.2em] text-[#96765D]">
                    Exclusive for customers
                  </p>

                  <h3 className="mt-4 font-serif text-3xl font-bold">
                    More treats, more joy!
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-[#80654F]">
                    Special discounts will be displayed here when activated.
                  </p>

                  <span className="absolute -bottom-5 -right-2 text-8xl opacity-10">
                    🎁
                  </span>
                </div>
              </div>
            </>
          )}

          {/* FOOTER */}
          <footer className="mt-16 border-t border-[#E2D1BE] pt-6 text-center text-xs tracking-wide text-[#96765D]">
            © 2026 QuickBite · Made for your campus cravings.
          </footer>
        </main>
      </div>
    </div>
  );
}

export default CustomerDashboard;
