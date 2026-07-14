const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Menu", href: "#menu" },
  { label: "Offers", href: "#offers" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-orange-200 bg-slate-900 px-4 py-10 text-white sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
        <div className="max-w-md">
          <div className="flex items-center gap-2 text-lg font-semibold">
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-orange-500 text-xl">
              🍜
            </span>
            Hungry Hour
          </div>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Delicious meals, fast delivery, and a smooth ordering experience from your favorite local picks.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:min-w-105 lg:grid-cols-2">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
              Quick links
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-orange-400">
              Contact
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-300">
              <li>hello@hungryhour.com</li>
              <li>+1 (555) 014-2030</li>
              <li>128 Flavor Street, Downtown</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-4 text-center text-sm text-slate-400">
        © 2026 Hungry Hour. All rights reserved.
      </div>
    </footer>
  );
}
