
import { useState } from "react";
import { useNavigate } from "react-router-dom";

// Online image fallback for dishes without a local photo.
// Requires an internet connection.
const onlineImage = (search) =>
  `https://loremflickr.com/640/480/${encodeURIComponent(search)}`;

const dishes = [
  // STARTERS
  { id: 1, name: "Classic French Fries", category: "Starters", price: 60, time: 15, image: "/images/food/frenchfries.jpg" },
  { id: 2, name: "Crispy Veg Burger", category: "Starters", price: 99, time: 12, image: "/images/food/Veg-Burger-Cover-Image.jpg" },
  { id: 3, name: "Grilled Cheese Sandwich", category: "Starters", price: 80, time: 10, image: "/images/food/grilled-cheese.jpg" },
  { id: 4, name: "Paneer Tikka", category: "Starters", price: 149, time: 18, image: "/images/food/Paneer-Tikka-Featured-1.jpg" },
  { id: 5, name: "Veg Spring Rolls", category: "Starters", price: 110, time: 15, image: "/images/food/vegspringroll.jpg" },
  { id: 6, name: "Masala Papad", category: "Starters", price: 49, time: 5, image: "/images/food/masalapapad.jpg" },
  { id: 7, name: "Cheese Garlic Bread", category: "Starters", price: 120, time: 12, image: "/images/food/Dominos-style-cheesy-garlic-bread-recipe.webp" },
  { id: 8, name: "Veg Momos", category: "Starters", price: 99, time: 15, image: "/images/food/vegmomos.jpg" },
  { id: 9, name: "Crispy Corn", category: "Starters", price: 119, time: 12, image: "/images/food/cripsycorn.jpg" },
  { id: 10, name: "Hara Bhara Kebab", category: "Starters", price: 129, time: 18, image: "https://www.mymasalabox.in/wp-content/uploads/2021/01/hara-kebab.jpg" },

  // MAIN COURSE
  { id: 11, name: "Dal Tadka", category: "Main Course", price: 149, time: 20, image: "/images/food/Dal-Tadka-1-2.jpg" },
  { id: 12, name: "Paneer Butter Masala", category: "Main Course", price: 229, time: 25, image: "/images/food/Paneer-Butter-Masala.jpg" },
  { id: 13, name: "Schezwan Noodles", category: "Main Course", price: 169, time: 15, image: "/images/food/veg-schezwan-hakka-noodles.png" },
  { id: 14, name: "Butter Naan (2 pcs)", category: "Main Course", price: 49, time: 10, image: "/images/food/Garlic-Butter-nan-recipe.jpg" },
  { id: 15, name: "Veg Fried Rice", category: "Main Course", price: 159, time: 15, image: "https://www.kannammacooks.com/wp-content/uploads/schezwan-veg-fried-rice-1.jpg" },
  { id: 16, name: "Chole Bhature", category: "Main Course", price: 139, time: 20, image: "/images/food/cholebhature.jpg" },
  { id: 17, name: "Veg Biryani", category: "Main Course", price: 179, time: 20, image: "/images/food/Vegetable-Dum-Biryani-5.jpg" },
  { id: 18, name: "Shahi Paneer", category: "Main Course", price: 219, time: 25, image: "https://bitesofindiaevan.com/wp-content/uploads/2025/01/shahi-paneer.png" },
  { id: 19, name: "Masala Dosa", category: "Main Course", price: 119, time: 15, image: "/images/food/masaladosa.jpg" },
  { id: 20, name: "Pav Bhaji", category: "Main Course", price: 129, time: 20, image: "/images/food/012023-pav-bhaji-lede.webp" },

  // BEVERAGES
  { id: 21, name: "Mango Shake", category: "Beverages", price: 89, time: 5, image: "/images/food/mango-milkshake2.webp" },
  { id: 22, name: "Cappuccino", category: "Beverages", price: 120, time: 5, image: "/images/food/cappuccino.webp" },
  { id: 23, name: "Cold Coffee", category: "Beverages", price: 110, time: 5, image: "https://mytastycurry.com/wp-content/uploads/2020/04/Cafe-style-cold-coffee-with-icecream.jpg" },
  { id: 24, name: "Fresh Lime Soda", category: "Beverages", price: 59, time: 4, image: "/images/food/SWEET-LIME-SODA.jpg" },
  { id: 25, name: "Chocolate Milkshake", category: "Beverages", price: 119, time: 5, image: "/images/food/chocolatemilkshake.jpg" },
  { id: 26, name: "Strawberry Smoothie", category: "Beverages", price: 129, time: 6, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUJInyCpZjLAube2BvvvG5CXip7AiZ6Aufi5CNO1szWJgXTwIglJIi8poM&s=10" },
  { id: 27, name: "Masala Chai", category: "Beverages", price: 30, time: 4, image: "/images/food/Masala-Chai-.jpg" },
  { id: 28, name: "Iced Latte", category: "Beverages", price: 130, time: 5, image: "/images/food/220629.iced_.latte_.vanilla-8882.webp" },
  { id: 29, name: "Watermelon Juice", category: "Beverages", price: 79, time: 5, image: "/images/food/watermelon-pineapple-juice.jpg" },
  { id: 30, name: "Oreo Shake", category: "Beverages", price: 139, time: 6, image: "https://bellyfull.net/wp-content/uploads/2020/07/Oreo-Milkshake-blog-3.jpg" },

  // DESSERTS
  { id: 31, name: "Gulab Jamun", category: "Desserts", price: 79, time: 5, image: "/images/food/Gulab-Jamun.png" },
  { id: 32, name: "Chocolate Lava Cake", category: "Desserts", price: 99, time: 10, image: "/images/food/Chocolate-Lava-Cakes-10.jpg" },
  { id: 33, name: "Vanilla Ice Cream", category: "Desserts", price: 50, time: 2, image: "/images/food/classic-vanilla-ice-cream.jpg" },
  { id: 34, name: "Brownie with Ice Cream", category: "Desserts", price: 129, time: 8, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQVuVM9kFxLjDERuC_n0EiSB_3VNMy27R_K9TsU0h2Rr7810C0jJN_3kInG&s=10" },
  { id: 35, name: "Red Velvet Pastry", category: "Desserts", price: 89, time: 3, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIgQsnjeJDjX4ZDVc60UUfPh8b7yYJjNQMeGjuFWtGyw&s=10" },
  { id: 36, name: "Chocolate Donut", category: "Desserts", price: 69, time: 3, image: "https://cdn.dotpe.in/longtail/item_thumbnails/7951447/VEnwtWXL-800-1066.webp" },
  { id: 37, name: "Strawberry Cheesecake", category: "Desserts", price: 149, time: 3, image: "https://www.piesandtacos.com/wp-content/uploads/2025/09/Strawberry-Cheesecake-55-scaled.jpg" },
  { id: 38, name: "Chocolate Mousse", category: "Desserts", price: 99, time: 5, image: "https://www.allrecipes.com/thmb/h1-rRJcI_8AMavPqqlBnwVIO3vA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/IMG_8145_Chocolate-Mousse-for-Beginners-4x3-cropped-757ae43035ff48cc8bc9ccffbd6cf3b7.jpg" },
  { id: 39, name: "Rasmalai", category: "Desserts", price: 89, time: 5, image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ1YkEcJmRmanZ9sE7vrjISQLeBfT4KibZSzPSwdwi1agoBY2vJ6p9lRzV0&s=10" },
  { id: 40, name: "Butterscotch Ice Cream", category: "Desserts", price: 69, time: 2, image: "https://www.cookwithmanali.com/wp-content/uploads/2014/11/Indian-Butterscotch-Ice-Cream-No-Churn.jpg" },
];

const categories = [
  "All",
  "Starters",
  "Main Course",
  "Beverages",
  "Desserts",
];

function FoodMenu({ onAddToCart }) {
  const navigate = useNavigate();

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [messageId, setMessageId] = useState(0);
  const [showLoginPopup, setShowLoginPopup] = useState(false);

  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory =
      activeCategory === "All" ||
      dish.category === activeCategory;

    const matchesSearch = dish.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const addToCart = (item) => {
    const isLoggedIn = localStorage.getItem("token");

    if (!isLoggedIn) {
      setShowLoginPopup(true);
      return;
    }

    onAddToCart(item);

    setMessage(`${item.name} added to cart!`);
    setMessageId((id) => id + 1);

    const currentMessageId = messageId + 1;

    setTimeout(() => {
      setMessageId((currentId) => {
        if (currentId === currentMessageId) {
          setMessage("");
        }
        return currentId;
      });
    }, 2500);
  };

  return (
    <section
      id="menu"
      className="relative bg-[#EDE1D3] px-5 py-20 sm:px-8 lg:px-16"
    >
      <div className="mx-auto max-w-7xl">

        {/* HEADING */}
        <div className="mb-10 text-center">
          <p className="mb-3 text-sm font-bold uppercase tracking-[0.25em] text-[#A77B59]">
            Freshly prepared for you
          </p>

          <h2 className="font-serif text-4xl font-bold text-[#38251B] sm:text-5xl">
            Explore Our Menu
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-[#80654F]">
            Delicious food, refreshing drinks and sweet treats.
            Find your favourite and enjoy every bite.
          </p>
        </div>

        {/* SEARCH */}
        <div className="mx-auto mb-8 max-w-md">
          <input
            type="text"
            placeholder="Search for your favourite food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-full border border-[#C8A889] bg-[#FAF6F0] px-6 py-4 text-[#38251B] outline-none placeholder:text-[#A99583] focus:border-[#70452E] focus:ring-2 focus:ring-[#A77B59]/20"
          />
        </div>

        {/* CATEGORY FILTERS */}
        <div className="mb-12 flex flex-wrap justify-center gap-3">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-6 py-3 text-sm font-semibold transition duration-300 ${
                activeCategory === category
                  ? "bg-[#38251B] text-white shadow-lg"
                  : "border border-[#C8A889] bg-[#F8F2E9] text-[#70452E] hover:bg-[#DDC3A9]"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* FOOD CARDS */}
        {filteredDishes.length > 0 ? (
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDishes.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-3xl border border-[#E4D3C0] bg-[#F1E7D9] shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                {/* IMAGE */}
                <div className="relative flex h-56 items-center justify-center overflow-hidden bg-[#DDC3A9]">

                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-center text-[#70452E]">
                    <span className="text-4xl">🍽️</span>
                    <span className="text-sm font-semibold">
                      {item.name}
                    </span>
                  </div>

                  <img
                    src={item.image}
                    alt={item.name}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.style.display = "none";
                    }}
                    className="absolute inset-0 z-10 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />

                  <span className="absolute left-4 top-4 z-20 rounded-full bg-[#38251B]/90 px-4 py-2 text-xs font-bold text-white">
                    {item.category}
                  </span>
                </div>

                {/* DISH DETAILS */}
                <div className="p-5">
                  <h3 className="text-lg font-bold text-[#38251B]">
                    {item.name}
                  </h3>

                  <p className="mt-2 text-sm text-[#80654F]">
                    ◷ {item.time} min preparation
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-[#DDC3A9] pt-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-widest text-[#80654F]">
                        Price
                      </p>

                      <p className="mt-1 text-2xl font-extrabold text-[#70452E]">
                        ₹{item.price}
                      </p>
                    </div>

                    <button
                      onClick={() => addToCart(item)}
                      className="rounded-full bg-[#70452E] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#38251B] active:scale-95"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl bg-[#F8F2E9] px-6 py-16 text-center">
            <p className="text-xl font-bold text-[#38251B]">
              No dishes found
            </p>
            <p className="mt-2 text-[#80654F]">
              Try searching for another dish.
            </p>
          </div>
        )}
      </div>

      {/* ADD TO CART SUCCESS MESSAGE */}
      {message && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-2xl border border-[#C8A889] bg-[#38251B] px-6 py-4 text-white shadow-2xl"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#A77B59] text-white">
            ✓
          </span>

          <div>
            <p className="font-bold">Added successfully!</p>
            <p className="text-sm text-[#E9D9C7]">
              {message}
            </p>
          </div>
        </div>
      )}

      {/* LOGIN REQUIRED POPUP */}
      {showLoginPopup && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4"
          onClick={() => setShowLoginPopup(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="login-popup-title"
            className="w-full max-w-md rounded-3xl bg-[#F8F2E9] p-8 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 text-5xl">🔐</div>

            <h2
              id="login-popup-title"
              className="text-2xl font-bold text-[#38251B]"
            >
              Login Required!
            </h2>

            <p className="mt-3 text-[#80654F]">
              Please login to your QuickBite account before ordering food.
            </p>

            <button
              onClick={() => navigate("/login")}
              className="mt-7 w-full rounded-full bg-[#70452E] py-3 font-bold text-white transition hover:bg-[#38251B]"
            >
              Login to Order
            </button>

            <button
              onClick={() => setShowLoginPopup(false)}
              className="mt-3 w-full rounded-full border border-[#C8A889] py-3 font-semibold text-[#70452E] hover:bg-[#E9D9C7]"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

export default FoodMenu;
