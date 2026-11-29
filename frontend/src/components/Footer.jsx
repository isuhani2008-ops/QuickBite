
function Footer() {
  return (
    <footer className="bg-stone-950 px-5 pb-7 pt-16 text-white md:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <a href="#home" className="flex items-center gap-2">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-2xl">
              🍔
            </span>
            <span className="text-2xl font-extrabold">
              Quick<span className="text-orange-400">Bite</span>
            </span>
          </a>
          <p className="mt-6 max-w-xs text-sm leading-7 text-stone-400">
            Delicious food, convenient ordering and a better campus canteen
            experience. Your favourite bites are just a click away.
          </p>
          <div className="mt-6 flex gap-3">
            {["Instagram", "Facebook", "YouTube"].map((social) => (
              <span
                key={social}
                className="rounded-lg border border-stone-700 px-3 py-2 text-xs font-semibold text-stone-300"
              >
                {social}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 text-lg font-bold">Quick Links</h3>
          <ul className="space-y-4 text-sm text-stone-400">
            {[
              ["Home", "#home"],
              ["Special Offers", "#offers"],
              ["Our Menu", "#menu"],
              ["About Us", "#about"],
              ["Contact Us", "#contact"],
            ].map(([label, href]) => (
              <li key={label}>
                <a href={href} className="transition hover:text-orange-400">
                  → {label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-6 text-lg font-bold">Contact Us</h3>
          <ul className="space-y-5 text-sm text-stone-400">
            <li className="flex gap-3">
              <span className="text-xl">📍</span>
              <span>Campus Canteen, College Campus</span>
            </li>
            <li className="flex gap-3">
              <span className="text-xl">✉️</span>
              <span>quickbite@example.com</span>
            </li>
            <li className="flex gap-3">
              <span className="text-xl">☎️</span>
              <span>+91 98765 43210</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="mb-6 text-lg font-bold">Opening Hours</h3>
          <div className="space-y-4 text-sm">
            <div className="flex justify-between gap-3 border-b border-stone-800 pb-3">
              <span className="text-stone-400">Monday – Friday</span>
              <span className="font-semibold text-orange-300">9 AM – 6 PM</span>
            </div>
            <div className="flex justify-between gap-3 border-b border-stone-800 pb-3">
              <span className="text-stone-400">Saturday</span>
              <span className="font-semibold text-orange-300">9 AM – 4 PM</span>
            </div>
            <div className="flex justify-between gap-3">
              <span className="text-stone-400">Sunday</span>
              <span className="font-semibold text-orange-300">Closed</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 max-w-7xl border-t border-stone-800 pt-7 text-center">
        <p className="text-sm text-stone-500">
          © {new Date().getFullYear()} QuickBite. All rights reserved.
        </p>
        <p className="mt-2 text-xs text-stone-600">
          Made with ❤️ for a better campus dining experience.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
