
function Contact() {
  return (
    <section id="contact" className="bg-[#fff7ed] px-5 py-20 md:px-12">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <span className="rounded-full bg-orange-100 px-5 py-2 text-sm font-semibold text-orange-600">
            GET IN TOUCH
          </span>
          <h2 className="mt-5 text-4xl font-extrabold text-stone-900">
            We'd Love to <span className="text-orange-500">Hear From You</span>
          </h2>
          <p className="mt-4 text-stone-500">
            Have a question or feedback? Our team is happy to help.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-amber-400 p-8 text-white shadow-xl md:p-10">
            <h3 className="mb-3 text-2xl font-bold">Contact Information</h3>
            <p className="mb-9 text-sm leading-6 text-orange-50">
              Visit us at the campus canteen or get in touch using the details below.
            </p>

            <div className="space-y-5">
              {[
                ["📍", "Our Location", "Campus Canteen, College Campus"],
                ["✉️", "Email Address", "quickbite@example.com"],
                ["☎️", "Phone Number", "+91 98765 43210"],
                ["⏰", "Opening Hours", "Monday – Saturday, 9 AM – 6 PM"],
              ].map(([icon, heading, detail]) => (
                <div key={heading} className="flex items-center gap-4 rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-xl">
                    {icon}
                  </span>
                  <div>
                    <h4 className="font-bold">{heading}</h4>
                    <p className="text-sm text-orange-50">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              alert("Thank you! Your message has been received.");
              event.currentTarget.reset();
            }}
            className="rounded-3xl border border-orange-100 bg-white p-8 shadow-lg md:p-10"
          >
            <h3 className="mb-2 text-2xl font-bold text-stone-900">Send Us a Message</h3>
            <p className="mb-8 text-sm text-stone-500">
              Fill in the details and share your thoughts with us.
            </p>

            <label className="mb-2 block text-sm font-semibold text-stone-700">Your Name</label>
            <input required type="text" placeholder="Enter your name" className="mb-5 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />

            <label className="mb-2 block text-sm font-semibold text-stone-700">Email Address</label>
            <input required type="email" placeholder="Enter your email" className="mb-5 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />

            <label className="mb-2 block text-sm font-semibold text-stone-700">Your Message</label>
            <textarea required rows="5" placeholder="Write your message here..." className="mb-6 w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100" />

            <button type="submit" className="w-full rounded-xl bg-orange-500 py-3.5 font-bold text-white shadow-lg shadow-orange-200 transition hover:bg-orange-600">
              Send Message →
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;
