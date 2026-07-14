const offers = [
  {
    title: "Weekend Feast",
    subtitle: "Save 20%",
    description: "Enjoy two signature mains and a dessert for the price of one combo.",
    badge: "Limited",
    accent: "from-orange-500 to-amber-400",
  },
  {
    title: "Lunch Rush Deal",
    subtitle: "$8 lunch box",
    description: "A complete meal with a wrap, fries, and drink before 3 PM.",
    badge: "Today only",
    accent: "from-slate-800 to-slate-600",
  },
  {
    title: "Free Delivery",
    subtitle: "On orders above $18",
    description: "No delivery fee for larger cravings, available until midnight.",
    badge: "New",
    accent: "from-emerald-500 to-lime-400",
  },
];

export default function Offers() {
  return (
    <section id="offers" className="px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className=" pt-20 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
              Special offers
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              Grab a deal before it disappears
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
              Fresh savings for lunch, dinner, and late-night cravings.
            </p>
          </div>

          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Browse menu
          </a>
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {offers.map((offer) => (
            <article
              key={offer.title}
              className="overflow-hidden rounded-[1.75rem] border border-orange-100 bg-white shadow-sm"
            >
              <div className={`bg-linear-to-br ${offer.accent} p-5 text-white`}>
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em]">
                    {offer.badge}
                  </span>
                  <span className="text-sm font-semibold">{offer.subtitle}</span>
                </div>
                <h3 className="mt-4 text-2xl font-bold">{offer.title}</h3>
              </div>

              <div className="p-5">
                <p className="text-sm leading-7 text-slate-600">{offer.description}</p>
                <button
                  type="button"
                  className="mt-5 rounded-full border border-orange-200 px-4 py-2 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
                >
                  Claim offer
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
