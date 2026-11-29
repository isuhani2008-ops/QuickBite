
const offers = [
  {
    icon: "🎉",
    tag: "WELCOME OFFER",
    title: "50% OFF",
    description: "On your first order",
    detail: "A delicious start to your QuickBite journey.",
    code: "FIRST50",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: "🛵",
    tag: "SPECIAL BENEFIT",
    title: "FREE DELIVERY",
    description: "On orders above ₹299",
    detail: "Enjoy your favourites without delivery charges.",
    code: "FREEDEL",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: "🍕",
    tag: "LIMITED OFFER",
    title: "BUY 1 GET 1",
    description: "On selected pizzas",
    detail: "More pizza, more happiness. Check selected items.",
    code: "BOGO",
    color: "from-rose-500 to-pink-600",
  },
];

function Offers() {
  return (
    <section id="offers" className="bg-white px-5 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-orange-100 px-5 py-2 text-sm font-bold text-orange-600">
            EXCLUSIVE DEALS
          </span>
          <h2 className="mt-5 text-3xl font-extrabold text-stone-900 md:text-5xl">
            Today's Special <span className="text-orange-500">Offers</span>
          </h2>
          <p className="mt-4 text-stone-500">
            More flavour, more savings and more reasons to enjoy QuickBite.
          </p>
        </div>

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {offers.map((offer) => (
            <article
              key={offer.code}
              className="group overflow-hidden rounded-3xl border border-orange-100 bg-[#fffaf5] shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className={`bg-gradient-to-br ${offer.color} p-7 text-white`}>
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-white/20 px-4 py-2 text-xs font-bold tracking-wider">
                    {offer.tag}
                  </span>
                  <span className="text-4xl">{offer.icon}</span>
                </div>
                <h3 className="mt-7 text-3xl font-black md:text-4xl">
                  {offer.title}
                </h3>
                <p className="mt-2 font-semibold text-white/90">
                  {offer.description}
                </p>
              </div>

              <div className="p-7">
                <p className="min-h-12 text-sm leading-6 text-stone-600">
                  {offer.detail}
                </p>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-dashed border-orange-200 pt-5">
                  <div>
                    <p className="text-xs font-semibold text-stone-400">USE CODE</p>
                    <p className="mt-1 font-extrabold tracking-wider text-orange-600">
                      {offer.code}
                    </p>
                  </div>
                  <a
                    href="#menu"
                    className="rounded-xl bg-stone-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-500"
                  >
                    Order Now →
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Offers;
