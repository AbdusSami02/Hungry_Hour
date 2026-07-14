const contactDetails = [
  {
    title: "Call us",
    value: "+1 (555) 014-2030",
    description: "Available daily from 10 AM to 11 PM",
  },
  {
    title: "Email",
    value: "hello@hungryhour.com",
    description: "We reply within a few hours",
  },
  {
    title: "Visit us",
    value: "128 Flavor Street, Downtown",
    description: "Open for dine-in and pickup",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl rounded-4xl bg-white p-6 shadow-lg sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
              Contact us
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              We’d love to hear from you
            </h2>
            <p className="mt-4 text-base leading-7 text-slate-600">
              Have a question, a special request, or feedback about your order? Reach out and our team will be happy to help.
            </p>

            <div className="mt-6 space-y-4">
              {contactDetails.map((item) => (
                <div key={item.title} className="rounded-2xl border border-orange-100 bg-orange-50 p-4">
                  <p className="text-sm font-semibold text-orange-600">{item.title}</p>
                  <p className="mt-1 font-semibold text-slate-900">{item.value}</p>
                  <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <form className="rounded-3xl border border-orange-100 bg-[#f5aa4d] p-5 text-black shadow-md sm:p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-black">
                Your name
                <input
                  type="text"
                  placeholder="Alex Carter"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-black outline-none placeholder:text-stone-700"
                />
              </label>

              <label className="block text-sm font-medium text-black">
                Email address
                <input
                  type="email"
                  placeholder="alex@email.com"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-black outline-none placeholder:text-stone-700"
                />
              </label>
            </div>

            <label className="mt-4 block text-sm font-medium text-black">
              Subject
              <input
                type="text"
                placeholder="Order issue"
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-black outline-none placeholder:text-stone-700"
              />
            </label>

            <label className="mt-4 block text-sm font-medium text-black">
              Message
              <textarea
                rows="5"
                placeholder="Tell us how we can help..."
                className="mt-2 w-full rounded-2xl border border-white/10 bg-white/10 px-3 py-3 text-sm text-black outline-none placeholder:text-sstone-700"
              />
            </label>

            <button
              type="button"
              className="mt-6 w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
            >
              Send message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
