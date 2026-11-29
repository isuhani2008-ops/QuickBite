
function About() {
  const features = [
    ["🥗", "Fresh Ingredients", "Carefully selected ingredients for every meal."],
    ["👨‍🍳", "Made with Care", "Food prepared with attention and quality."],
    ["⚡", "Quick Service", "Spend less time waiting and more time enjoying."],
    ["❤️", "Student Friendly", "Delicious choices at campus-friendly prices."],
  ];

  return (
    <section id="about" className="overflow-hidden bg-[#fffaf5] px-5 py-20 md:px-12">
      <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        <div className="relative">
          <div className="absolute -left-5 -top-5 h-40 w-40 rounded-full bg-orange-200/60 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1000"
              alt="A welcoming restaurant dining space"
              className="h-[420px] w-full object-cover md:h-[520px]"
            />
          </div>

          <div className="absolute -bottom-6 right-4 rounded-2xl bg-white p-5 shadow-xl md:right-[-20px]">
            <p className="text-3xl font-black text-orange-500">100%</p>
            <p className="mt-1 text-sm font-semibold text-stone-600">Made with care</p>
          </div>
        </div>

        <div className="pt-5 lg:pt-0">
          <span className="rounded-full bg-orange-100 px-5 py-2 text-sm font-bold text-orange-600">
            ABOUT QUICKBITE
          </span>

          <h2 className="mt-6 text-3xl font-extrabold leading-tight text-stone-900 md:text-5xl">
            Good Food Makes
            <span className="text-orange-500"> Great Days.</span>
          </h2>

          <p className="mt-6 leading-8 text-stone-600">
            QuickBite is designed to make campus dining easier and more
            enjoyable. Browse your favourite dishes, discover special offers
            and place your orders from one convenient place.
          </p>

          <p className="mt-4 leading-8 text-stone-600">
            Our goal is simple: bring students delicious food, convenient
            ordering and a better canteen experience.
          </p>

          <div className="mt-9 grid gap-6 sm:grid-cols-2">
            {features.map(([icon, title, description]) => (
              <div key={title} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-2xl">
                  {icon}
                </span>
                <div>
                  <h3 className="font-bold text-stone-800">{title}</h3>
                  <p className="mt-1 text-sm leading-6 text-stone-500">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a
            href="#menu"
            className="mt-9 inline-block rounded-xl bg-orange-500 px-7 py-3.5 font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600"
          >
            Discover Our Menu →
          </a>
        </div>
      </div>
    </section>
  );
}

export default About;
