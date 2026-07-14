const stats = [
  { value: "25 min", label: "Fast delivery" },
  { value: "4.8/5", label: "Rated by diners" },
];

const highlights = [
  "Fresh ingredients every day",
  "Live order tracking",
  "Easy checkout in seconds",
];

export default function Home() {
  return (
    <section id="home" className="px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div className="mx-auto grid max-w-7xl gap-6 rounded-4xl bg-linear-to-br from-orange-500 via-orange-400 to-amber-300 p-6 shadow-xl sm:p-8 lg:grid-cols-[1.1fr_0.9fr] lg:p-12">
        <div className="flex flex-col justify-center">
          <span className="inline-flex w-fit items-center rounded-full border border-white/50 bg-white/20 px-3 py-1 text-sm font-semibold text-white backdrop-blur">
            🍕 Good food. Great company.
          </span>

          <h1 className="mt-4 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">
            Crave it. Order it. Eat it fast.
          </h1>

          <p className="mt-4 max-w-xl text-lg text-orange-50/95 sm:text-xl">
            Discover your favorite meals, enjoy quick delivery, and make every dinner feel special from the comfort of home.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
            >
              Explore Menu
            </a>
            <a
              href="#offers"
              className="rounded-full border border-white/80 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              View Deals
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {stats.map((item) => (
              <div key={item.label} className="rounded-2xl bg-white/20 p-3 text-center backdrop-blur">
                <p className="text-xl font-bold text-white">{item.value}</p>
                <p className="text-sm text-orange-50">{item.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-3xl bg-white/95 p-4 shadow-lg sm:p-6">
          <div className="rounded-[1.25rem] bg-orange-50 p-4 sm:p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-orange-500">Today&apos;s favorite</p>
                <h2 className="mt-1 text-2xl font-bold text-slate-900">Spicy Chicken Wrap</h2>
              </div>
              <span className="rounded-full bg-orange-500 px-3 py-1 text-sm font-semibold text-white">
                $12.90
              </span>
            </div>

            <div className="mt-4 rounded-[1.2rem] bg-linear-to-r from-orange-400 to-amber-400 p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-orange-100">Hot & ready</p>
                  <p className="text-2xl font-bold">Delivered in 25 mins</p>
                </div>
                <div className="text-4xl">🥘</div>
              </div>
            </div>

            <ul className="mt-4 space-y-3">
              {highlights.map((item) => (
                <li key={item} className="flex items-center gap-2 rounded-xl bg-white p-3 text-sm font-medium text-slate-700 shadow-sm">
                  <span className="text-orange-500">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
