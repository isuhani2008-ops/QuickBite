
import { useCallback, useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

const API = "http://localhost:5000/api";

const statuses = [
  "placed",
  "accepted",
  "preparing",
  "ready",
  "completed",
  "cancelled",
];

const foodImages = [
  {
    keywords: ["burger", "sandwich"],
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500",
  },
  {
    keywords: ["pasta", "noodle", "macaroni"],
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=500",
  },
  {
    keywords: ["pizza"],
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
  },
  {
    keywords: ["coffee", "tea", "drink", "juice", "shake"],
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500",
  },
  {
    keywords: ["fries", "potato"],
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=500",
  },
];

const getFoodImage = (item) => {
  if (item.image || item.imageUrl) {
    return item.image || item.imageUrl;
  }

  const name = (item.name || "").toLowerCase();
  const match = foodImages.find((food) =>
    food.keywords.some((keyword) => name.includes(keyword))
  );

  return (
    match?.image ||
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500"
  );
};

const statusStyles = {
  placed: "bg-amber-100 text-amber-800",
  accepted: "bg-blue-100 text-blue-800",
  preparing: "bg-orange-100 text-orange-800",
  ready: "bg-emerald-100 text-emerald-800",
  completed: "bg-stone-200 text-stone-700",
  cancelled: "bg-red-100 text-red-700",
};

const progressSteps = ["placed", "accepted", "preparing", "ready", "completed"];

function StaffDashboard() {
  const navigate = useNavigate();

  const [staff] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("staffUser") || "null");
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const [activeFilter, setActiveFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [activeSection, setActiveSection] = useState("overview");

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [creating, setCreating] = useState(false);
  const [createMessage, setCreateMessage] = useState("");
  const [createError, setCreateError] = useState("");

  const [chefData, setChefData] = useState({
    name: "",
    staffId: "",
    email: "",
    password: "",
    role: "chef",
  });

  const token = localStorage.getItem("staffToken");
  const isAdmin = staff?.role === "admin";

  const logout = () => {
    localStorage.removeItem("staffToken");
    localStorage.removeItem("staffUser");
    navigate("/staff-login");
  };

  const fetchOrders = useCallback(async (showRefresh = false) => {
    try {
      if (showRefresh) setRefreshing(true);
      setError("");

      const response = await fetch(`${API}/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load orders.");
      }

      setOrders(Array.isArray(data) ? data : data.orders || []);
    } catch (err) {
      setError(err.message || "Unable to load orders.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [token]);

  useEffect(() => {
    if (!token || !staff || !["admin", "chef"].includes(staff.role)) {
      logout();
      return;
    }

    fetchOrders();

    const refreshInterval = setInterval(() => {
      fetchOrders();
    }, 30000);

    return () => clearInterval(refreshInterval);
    // Authentication is checked when the dashboard first mounts.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateStatus = async (orderId, orderStatus) => {
    try {
      setUpdatingId(orderId);
      setError("");

      const response = await fetch(`${API}/orders/${orderId}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderStatus }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not update order.");
      }

      await fetchOrders();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId("");
    }
  };

  const handleChefChange = (e) => {
    setChefData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const createStaff = async (e) => {
    e.preventDefault();
    setCreating(true);
    setCreateError("");
    setCreateMessage("");

    try {
      const response = await fetch(`${API}/staff-auth/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(chefData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Could not create staff account.");
      }

      setCreateMessage("Staff account created successfully!");
      setChefData({
        name: "",
        staffId: "",
        email: "",
        password: "",
        role: "chef",
      });
    } catch (err) {
      setCreateError(err.message);
    } finally {
      setCreating(false);
    }
  };

  const getCount = (status) =>
    orders.filter((order) => order.orderStatus === status).length;

  const money = (amount) => `₹${Number(amount || 0).toFixed(2)}`;

  const filteredOrders = useMemo(() => {
    const query = search.trim().toLowerCase();

    return orders.filter((order) => {
      const matchesFilter =
        activeFilter === "all" || order.orderStatus === activeFilter;

      const matchesSearch =
        !query ||
        String(order._id || "").toLowerCase().includes(query) ||
        (order.customer?.name || "").toLowerCase().includes(query) ||
        (order.customer?.email || "").toLowerCase().includes(query) ||
        (order.items || []).some((item) =>
          (item.name || "").toLowerCase().includes(query)
        );

      return matchesFilter && matchesSearch;
    });
  }, [orders, activeFilter, search]);

  const activeOrders = orders.filter((order) =>
    ["placed", "accepted", "preparing", "ready"].includes(order.orderStatus)
  );

  const totalRevenue = orders
    .filter((order) => order.orderStatus === "completed")
    .reduce((sum, order) => sum + Number(order.totalAmount || 0), 0);

  const popularItems = useMemo(() => {
    const itemCounts = {};

    orders.forEach((order) => {
      (order.items || []).forEach((item) => {
        const name = item.name || "Unknown item";
        itemCounts[name] = (itemCounts[name] || 0) + Number(item.quantity || 0);
      });
    });

    return Object.entries(itemCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [orders]);

  if (!staff) return null;

  const navItems = [
    { id: "overview", label: "Overview", icon: "⌂" },
    { id: "orders", label: "Orders", icon: "▤" },
    ...(isAdmin
      ? [
          { id: "menu", label: "Popular Items", icon: "✦" },
          { id: "staff", label: "Staff Management", icon: "♙" },
        ]
      : []),
  ];

  const goToSection = (section) => {
    setActiveSection(section);
    document.getElementById(section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F0E9] text-[#38251B]">
      <div className="flex min-h-screen">
        {/* SIDEBAR */}
        <aside className="hidden w-64 shrink-0 flex-col bg-[#2D1D16] text-white lg:flex">
          <div className="border-b border-white/10 px-7 py-7">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#A77B59] text-2xl">
                ✦
              </div>
              <div>
                <h1 className="text-xl font-black tracking-tight">
                  QuickBite<span className="text-[#C8A889]">.</span>
                </h1>
                <p className="text-[10px] uppercase tracking-[0.25em] text-[#C8A889]">
                  Staff workspace
                </p>
              </div>
            </div>
          </div>

          <div className="px-5 py-7">
            <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#A88C78]">
              Workspace
            </p>

            <nav className="space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => goToSection(item.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-semibold transition ${
                    activeSection === item.id
                      ? "bg-[#A77B59] text-white shadow-lg"
                      : "text-[#E9D9C7] hover:bg-white/10"
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="mt-auto p-5">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-[#C8A889] font-bold text-[#38251B]">
                {(staff.name || "S").charAt(0).toUpperCase()}
              </div>
              <p className="font-semibold">{staff.name}</p>
              <p className="mt-1 text-xs capitalize text-[#C8A889]">
                {staff.role} account
              </p>
              <button
                onClick={logout}
                className="mt-4 w-full rounded-lg border border-white/20 px-3 py-2 text-sm text-[#E9D9C7] transition hover:bg-white/10"
              >
                ↗ Sign out
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN CONTENT */}
        <main className="min-w-0 flex-1">
          {/* TOP BAR */}
          <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-[#E6D9CA] bg-[#FBF8F3]/95 px-5 py-4 backdrop-blur-md md:px-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#A77B59]">
                QuickBite / Staff portal
              </p>
              <h2 className="mt-1 text-lg font-bold">
                {isAdmin ? "Administration" : "Kitchen workspace"}
              </h2>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden rounded-full bg-[#E9D9C7] px-3 py-2 text-xs font-semibold capitalize text-[#6F4933] sm:inline-flex">
                ● {staff.role} access
              </span>
              <button
                onClick={() => fetchOrders(true)}
                disabled={refreshing}
                className="rounded-xl bg-[#38251B] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#6F4933] disabled:opacity-60"
              >
                {refreshing ? "Refreshing..." : "↻ Refresh"}
              </button>
              <button
                onClick={logout}
                className="rounded-xl border border-[#C8A889] px-4 py-2.5 text-sm font-semibold text-[#6F4933] hover:bg-[#F0E5D9] lg:hidden"
              >
                Logout
              </button>
            </div>
          </header>

          <div className="mx-auto max-w-[1500px] space-y-8 px-4 py-7 md:px-8 md:py-9">
            {/* WELCOME BANNER */}
            <section
              id="overview"
              className="relative isolate overflow-hidden rounded-[28px] bg-[#38251B] px-6 py-8 text-white shadow-xl md:px-10 md:py-11"
            >
              <div
                className="absolute inset-0 -z-10 bg-cover bg-center opacity-30"
                style={{
                  backgroundImage:
                    "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=1600')",
                }}
              />
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#2D1D16] via-[#38251B]/90 to-[#38251B]/30" />

              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#E4C5A7]">
                  {isAdmin ? "Management overview" : "Kitchen operations"}
                </p>
                <h2 className="mt-3 text-3xl font-black leading-tight md:text-4xl">
                  Welcome back, {staff.name?.split(" ")[0]}.
                </h2>
                <p className="mt-3 max-w-lg text-sm leading-6 text-[#F0E3D6] md:text-base">
                  {isAdmin
                    ? "Keep your canteen running smoothly. Review orders, monitor activity and manage your team."
                    : "Your kitchen workspace is ready. Review incoming orders and keep every preparation moving."}
                </p>
                <button
                  onClick={() => goToSection("orders")}
                  className="mt-6 rounded-xl bg-[#D4B08E] px-5 py-3 text-sm font-bold text-[#38251B] transition hover:bg-white"
                >
                  View orders <span className="ml-2">→</span>
                </button>
              </div>
            </section>

            {/* SUMMARY CARDS */}
            <section className="grid grid-cols-2 gap-4 xl:grid-cols-4">
              {[
                {
                  label: "Total orders",
                  value: orders.length,
                  icon: "▤",
                  note: "All recorded orders",
                },
                {
                  label: "Active orders",
                  value: activeOrders.length,
                  icon: "◷",
                  note: "Still in progress",
                },
                {
                  label: "Ready for pickup",
                  value: getCount("ready"),
                  icon: "✓",
                  note: "Awaiting collection",
                },
                {
                  label: "Completed sales",
                  value: money(totalRevenue),
                  icon: "₹",
                  note: "Completed orders only",
                },
              ].map((card) => (
                <div
                  key={card.label}
                  className="group rounded-2xl border border-[#E9D9C7] bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-[#806B5B]">
                      {card.label}
                    </p>
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F3E9DE] text-lg font-bold text-[#805B40]">
                      {card.icon}
                    </span>
                  </div>
                  <p className="mt-4 break-words text-2xl font-black text-[#38251B] md:text-3xl">
                    {card.value}
                  </p>
                  <p className="mt-1 text-xs text-[#9B8878]">{card.note}</p>
                </div>
              ))}
            </section>

            {/* ORDER STATUS OVERVIEW */}
            <section className="rounded-2xl border border-[#E9D9C7] bg-white p-5 shadow-sm md:p-6">
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-lg font-bold">Kitchen activity</h3>
                  <p className="mt-1 text-sm text-[#8B7868]">
                    Current order status breakdown
                  </p>
                </div>
                <span className="rounded-full bg-[#F5F0E9] px-3 py-1.5 text-xs font-semibold text-[#6F4933]">
                  Live order data
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-6">
                {statuses.map((status) => {
                  const count = getCount(status);
                  const percentage = orders.length
                    ? (count / orders.length) * 100
                    : 0;

                  return (
                    <button
                      key={status}
                      onClick={() => {
                        setActiveFilter(status);
                        goToSection("orders");
                      }}
                      className="rounded-xl bg-[#FAF7F2] p-4 text-left transition hover:bg-[#F0E5D9]"
                    >
                      <p className="text-xs font-semibold capitalize text-[#806B5B]">
                        {status}
                      </p>
                      <p className="mt-2 text-2xl font-black">{count}</p>
                      <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E9D9C7]">
                        <div
                          className="h-full rounded-full bg-[#A77B59]"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ORDERS */}
            <section id="orders" className="scroll-mt-24">
              <div className="mb-5 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A77B59]">
                    Order centre
                  </p>
                  <h3 className="mt-1 text-2xl font-black">Manage orders</h3>
                  <p className="mt-1 text-sm text-[#8B7868]">
                    Search, review and update customer orders.
                  </p>
                </div>
                <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#6F4933] shadow-sm">
                  {filteredOrders.length} shown
                </span>
              </div>

              {error && (
                <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
                  {error}
                </div>
              )}

              <div className="mb-5 flex flex-col gap-3 rounded-2xl border border-[#E9D9C7] bg-white p-4 md:flex-row">
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search customer, order ID or food item..."
                  className="min-w-0 flex-1 rounded-xl border border-[#E2D4C5] bg-[#FCFAF7] px-4 py-3 text-sm outline-none transition focus:border-[#A77B59] focus:ring-2 focus:ring-[#A77B59]/20"
                />

                <select
                  value={activeFilter}
                  onChange={(e) => setActiveFilter(e.target.value)}
                  className="rounded-xl border border-[#E2D4C5] bg-[#FCFAF7] px-4 py-3 text-sm outline-none focus:border-[#A77B59]"
                >
                  <option value="all">All statuses</option>
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status.charAt(0).toUpperCase() + status.slice(1)}
                    </option>
                  ))}
                </select>
              </div>

              {loading ? (
                <div className="rounded-2xl bg-white p-12 text-center text-[#806B5B]">
                  Loading your orders...
                </div>
              ) : filteredOrders.length === 0 ? (
                <div className="rounded-2xl border border-[#E9D9C7] bg-white p-12 text-center">
                  <div className="text-5xl">🍽️</div>
                  <h4 className="mt-4 text-xl font-bold">No matching orders</h4>
                  <p className="mt-2 text-sm text-[#8B7868]">
                    Try another search or select a different status.
                  </p>
                  <button
                    onClick={() => {
                      setSearch("");
                      setActiveFilter("all");
                    }}
                    className="mt-5 rounded-xl bg-[#38251B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6F4933]"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {filteredOrders.map((order) => {
                    const currentStep = progressSteps.indexOf(
                      order.orderStatus
                    );

                    return (
                      <article
                        key={order._id}
                        className="overflow-hidden rounded-2xl border border-[#E9D9C7] bg-white shadow-sm transition hover:shadow-md"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F0E7DE] px-5 py-4 md:px-6">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A77B59]">
                              Order reference
                            </p>
                            <p className="mt-1 break-all text-sm font-bold">
                              #{String(order._id).slice(-8).toUpperCase()}
                            </p>
                            <p className="mt-1 text-xs text-[#8B7868]">
                              {order.createdAt
                                ? new Date(order.createdAt).toLocaleString()
                                : "Date unavailable"}
                            </p>
                          </div>

                          <div className="flex items-center gap-3">
                            <span
                              className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                                statusStyles[order.orderStatus] ||
                                "bg-stone-100 text-stone-700"
                              }`}
                            >
                              {order.orderStatus || "placed"}
                            </span>
                            <div className="text-right">
                              <p className="text-xs text-[#8B7868]">Total</p>
                              <p className="text-lg font-black">
                                {money(order.totalAmount)}
                              </p>
                            </div>
                          </div>
                        </div>

                        <div className="grid gap-5 p-5 md:grid-cols-[1fr_1.5fr] md:p-6">
                          <div className="space-y-4">
                            <div className="rounded-xl bg-[#FAF7F2] p-4">
                              <h4 className="mb-2 text-sm font-bold">
                                Customer
                              </h4>
                              <p className="text-sm font-semibold">
                                {order.customer?.name || "Not available"}
                              </p>
                              <p className="mt-1 break-all text-xs text-[#806B5B]">
                                {order.customer?.email || "No email"}
                              </p>
                              <p className="mt-1 text-xs text-[#806B5B]">
                                {order.customer?.phone || "No phone"}
                              </p>
                            </div>

                            <div className="rounded-xl bg-[#FAF7F2] p-4">
                              <h4 className="mb-2 text-sm font-bold">
                                Payment details
                              </h4>
                              <p className="text-xs text-[#806B5B]">
                                Method:{" "}
                                <span className="font-semibold uppercase text-[#38251B]">
                                  {order.paymentMethod || "N/A"}
                                </span>
                              </p>
                              <p className="mt-2 text-xs text-[#806B5B]">
                                Payment status:{" "}
                                <span className="font-semibold capitalize text-[#38251B]">
                                  {order.paymentStatus || "pending"}
                                </span>
                              </p>
                              <p className="mt-2 text-xs text-[#806B5B]">
                                Preparation:{" "}
                                <span className="font-semibold text-[#38251B]">
                                  {order.estimatedPrepTimeMinutes || 25} min
                                </span>
                              </p>
                            </div>
                          </div>

                          <div>
                            <div className="mb-3 flex items-center justify-between">
                              <h4 className="text-sm font-bold">
                                Items in this order
                              </h4>
                              <span className="text-xs text-[#8B7868]">
                                {order.items?.length || 0} items
                              </span>
                            </div>

                            <div className="space-y-3">
                              {(order.items || []).map((item, index) => (
                                <div
                                  key={`${item.name}-${index}`}
                                  className="flex items-center gap-3 rounded-xl border border-[#F0E7DE] p-2.5"
                                >
                                  <img
                                    src={getFoodImage(item)}
                                    alt={item.name || "Food item"}
                                    className="h-16 w-16 shrink-0 rounded-lg object-cover"
                                    onError={(e) => {
                                      e.currentTarget.style.display = "none";
                                    }}
                                  />
                                  <div className="min-w-0 flex-1">
                                    <p className="truncate text-sm font-bold">
                                      {item.name}
                                    </p>
                                    <p className="mt-1 text-xs text-[#806B5B]">
                                      Quantity: {item.quantity}
                                    </p>
                                  </div>
                                  <p className="shrink-0 text-sm font-bold">
                                    {money(
                                      Number(item.price || 0) *
                                        Number(item.quantity || 0)
                                    )}
                                  </p>
                                </div>
                              ))}
                            </div>

                            {order.specialRequirements && (
                              <div className="mt-4 rounded-xl border border-[#E8D4BD] bg-[#FBF4EA] p-4">
                                <p className="text-xs font-bold uppercase tracking-wide text-[#805B40]">
                                  Special instructions
                                </p>
                                <p className="mt-1 text-sm text-[#6F4933]">
                                  {order.specialRequirements}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>

                        <div className="border-t border-[#F0E7DE] bg-[#FCFAF7] px-5 py-4 md:px-6">
                          {order.orderStatus !== "cancelled" && (
                            <div className="mb-5">
                              <div className="mb-2 flex justify-between text-[10px] font-semibold uppercase tracking-wide text-[#8B7868]">
                                <span>Order progress</span>
                                <span>
                                  {currentStep >= 0
                                    ? `${currentStep + 1} of 5`
                                    : "Cancelled"}
                                </span>
                              </div>
                              <div className="flex gap-1.5">
                                {progressSteps.map((step, index) => (
                                  <div
                                    key={step}
                                    className={`h-1.5 flex-1 rounded-full ${
                                      currentStep >= index
                                        ? "bg-[#A77B59]"
                                        : "bg-[#E9D9C7]"
                                    }`}
                                  />
                                ))}
                              </div>
                              <div className="mt-2 flex justify-between gap-1 text-[9px] capitalize text-[#8B7868] sm:text-[10px]">
                                {progressSteps.map((step) => (
                                  <span key={step}>{step}</span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="flex flex-wrap items-center justify-between gap-3">
                            <p className="text-xs text-[#806B5B]">
                              Update this order when its kitchen status changes.
                            </p>

                            <div className="flex items-center gap-2">
                              <label
                                htmlFor={`status-${order._id}`}
                                className="text-xs font-bold"
                              >
                                Status
                              </label>
                              <select
                                id={`status-${order._id}`}
                                value={order.orderStatus || "placed"}
                                disabled={
                                  updatingId === order._id ||
                                  ["completed", "cancelled"].includes(
                                    order.orderStatus
                                  )
                                }
                                onChange={(e) =>
                                  updateStatus(order._id, e.target.value)
                                }
                                className="max-w-[155px] rounded-lg border border-[#D8C5B2] bg-white px-3 py-2 text-xs font-semibold capitalize outline-none focus:ring-2 focus:ring-[#A77B59]/30 disabled:opacity-50"
                              >
                                {statuses.map((status) => (
                                  <option key={status} value={status}>
                                    {status}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          {updatingId === order._id && (
                            <p className="mt-2 text-right text-xs text-[#806B5B]">
                              Saving status...
                            </p>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>

            {/* ADMIN: POPULAR ITEMS */}
            {isAdmin && (
              <section
                id="menu"
                className="scroll-mt-24 rounded-2xl border border-[#E9D9C7] bg-white p-5 shadow-sm md:p-6"
              >
                <div className="mb-5">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A77B59]">
                    Menu insights
                  </p>
                  <h3 className="mt-1 text-xl font-black">Popular items</h3>
                  <p className="mt-1 text-sm text-[#8B7868]">
                    Items ranked by quantities in the orders currently loaded.
                  </p>
                </div>

                {popularItems.length === 0 ? (
                  <p className="rounded-xl bg-[#FAF7F2] p-5 text-sm text-[#806B5B]">
                    Popular items will appear when orders contain food items.
                  </p>
                ) : (
                  <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                    {popularItems.map(([name, quantity], index) => (
                      <div
                        key={name}
                        className="flex items-center gap-3 rounded-xl bg-[#FAF7F2] p-3"
                      >
                        <img
                          src={getFoodImage({ name })}
                          alt={name}
                          className="h-14 w-14 rounded-xl object-cover"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-bold">{name}</p>
                          <p className="mt-1 text-xs text-[#806B5B]">
                            {quantity} ordered
                          </p>
                        </div>
                        <span className="text-sm font-black text-[#A77B59]">
                          #{index + 1}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {/* ADMIN: STAFF MANAGEMENT */}
            {isAdmin && (
              <section
                id="staff"
                className="scroll-mt-24 rounded-2xl border border-[#E9D9C7] bg-white p-5 shadow-sm md:p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A77B59]">
                      Team workspace
                    </p>
                    <h3 className="mt-1 text-xl font-black">
                      Staff management
                    </h3>
                    <p className="mt-1 text-sm text-[#8B7868]">
                      Create individual Chef or Admin accounts.
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setShowCreateForm(!showCreateForm);
                      setCreateError("");
                      setCreateMessage("");
                    }}
                    className="rounded-xl bg-[#38251B] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#6F4933]"
                  >
                    {showCreateForm ? "Close form" : "+ Add staff member"}
                  </button>
                </div>

                {showCreateForm && (
                  <form
                    onSubmit={createStaff}
                    className="mt-6 grid gap-4 border-t border-[#F0E7DE] pt-6 md:grid-cols-2"
                  >
                    {[
                      { label: "Full name", name: "name", type: "text" },
                      { label: "Staff ID", name: "staffId", type: "text" },
                      { label: "Email address", name: "email", type: "email" },
                      { label: "Password", name: "password", type: "password" },
                    ].map((field) => (
                      <div key={field.name}>
                        <label className="mb-2 block text-sm font-semibold">
                          {field.label}
                        </label>
                        <input
                          type={field.type}
                          name={field.name}
                          value={chefData[field.name]}
                          onChange={handleChefChange}
                          required
                          minLength={
                            field.name === "password" ? 8 : undefined
                          }
                          className="w-full rounded-xl border border-[#D8C5B2] bg-[#FCFAF7] p-3 text-sm outline-none focus:border-[#A77B59] focus:ring-2 focus:ring-[#A77B59]/20"
                          placeholder={`Enter ${field.label.toLowerCase()}`}
                        />
                      </div>
                    ))}

                    <div>
                      <label className="mb-2 block text-sm font-semibold">
                        Account role
                      </label>
                      <select
                        name="role"
                        value={chefData.role}
                        onChange={handleChefChange}
                        className="w-full rounded-xl border border-[#D8C5B2] bg-[#FCFAF7] p-3 text-sm"
                      >
                        <option value="chef">Chef</option>
                        <option value="admin">Admin</option>
                      </select>
                    </div>

                    <div className="flex items-end">
                      <button
                        type="submit"
                        disabled={creating}
                        className="w-full rounded-xl bg-[#6F4933] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#38251B] disabled:opacity-60"
                      >
                        {creating ? "Creating account..." : "Create account"}
                      </button>
                    </div>

                    {createMessage && (
                      <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-800 md:col-span-2">
                        {createMessage}
                      </p>
                    )}

                    {createError && (
                      <p className="rounded-xl bg-red-50 p-3 text-sm text-red-700 md:col-span-2">
                        {createError}
                      </p>
                    )}
                  </form>
                )}
              </section>
            )}

            <footer className="pb-5 text-center text-xs text-[#9B8878]">
              QuickBite Staff Workspace · Made for smoother service
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}

export default StaffDashboard;
