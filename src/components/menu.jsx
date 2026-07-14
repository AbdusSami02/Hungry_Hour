import { Link } from "react-router-dom";

const menuItems = [
  {
    id: "smoky-burger",
    name: "Smoky BBQ Burger",
    price: 13.5,
    tag: "Best Seller",
    time: "10 min prep",
    description: "Double beef patties, caramelized onions, cheddar, and house BBQ sauce.",
  },
  {
    id: "spicy-wrap",
    name: "Spicy Chicken Wrap",
    price: 12.9,
    tag: "Hot Pick",
    time: "8 min prep",
    description: "Crispy chicken, lettuce, pickles, and a bold chili aioli in a toasted wrap.",
  },
  {
    id: "garden-pasta",
    name: "Garden Pasta Bowl",
    price: 11.2,
    tag: "Veggie Favorite",
    time: "12 min prep",
    description: "Creamy roasted tomato pasta with spinach, mushrooms, and parmesan crunch.",
  },
  {
    id: "loaded-fries",
    name: "Loaded Truffle Fries",
    price: 7.8,
    tag: "Snack Attack",
    time: "5 min prep",
    description: "Crispy fries topped with cheese sauce, herbs, and a drizzle of truffle oil.",
  },
  {
    id: "taco-platter",
    name: "Street Taco Platter",
    price: 14.4,
    tag: "Crowd Favorite",
    time: "9 min prep",
    description: "Three tacos filled with grilled chicken, salsa verde, and lime crema.",
  },
  {
    id: "choco-shake",
    name: "Choco Lava Shake",
    price: 6.5,
    tag: "Dessert",
    time: "4 min prep",
    description: "Rich chocolate shake with whipped cream and a soft fudge swirl.",
  },
];

function formatPrice(price) {
  return `$${price.toFixed(2)}`;
}

export default function Menu({
  addToCart,
  cartItems = [],
  updateCartQuantity,
  removeFromCart,
}) {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <section id="menu" className="  px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <div className=" pt-20 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
              Popular picks
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              Choose your next favorite meal
            </h2>
            <p className="mt-3 max-w-2xl text-base text-slate-600 sm:text-lg">
              Freshly made, fast delivery, and built for hungry evenings.
            </p>
          </div>

          <div className="rounded-full border border-orange-200 bg-white px-4 py-2 text-sm font-medium text-slate-600 shadow-sm">
            {totalItems} item{totalItems === 1 ? "" : "s"} in cart
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.55fr_0.85fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {menuItems.map((item) => (
              <article
                key={item.id}
                className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="rounded-full bg-orange-100 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-600">
                      {item.tag}
                    </p>
                    <h3 className="mt-3 text-xl font-bold text-slate-900">{item.name}</h3>
                  </div>
                  <span className="text-lg font-bold text-orange-500">{formatPrice(item.price)}</span>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-600">{item.description}</p>

                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-medium text-orange-500">{item.time}</span>
                  <button
                    type="button"
                    onClick={() => addToCart(item)}
                    className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-orange-600"
                  >
                    + Add to cart
                  </button>
                </div>
              </article>
            ))}
          </div>

          <aside className="rounded-3xl border border-orange-100 bg-[#f5aa4d] p-5 text-black shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold text-black">Your order</p>
                <h3 className="text-2xl font-bold">Cart summary</h3>
              </div>
              <span className="rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-orange-100">
                {totalItems}
              </span>
            </div>

            {cartItems.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/10 p-4 text-sm leading-6 text-black">
                Start with a favorite dish and add it to your cart for a quick checkout.
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white/10 px-3 py-3 text-black"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-semibold">{item.name}</p>
                        <p className="mt-1 text-sm text-black">{formatPrice(item.price)} each</p>
                      </div>
                      <p className="font-semibold">{formatPrice(item.price * item.quantity)}</p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-3">
                      <div className="flex items-center rounded-full border border-white/20 bg-slate-950/30">
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, -1)}
                          className="flex h-8 w-8 items-center justify-center text-lg font-semibold text-black"
                          aria-label={`Decrease quantity of ${item.name}`}
                        >
                          −
                        </button>
                        <span className="min-w-8 text-center text-sm font-semibold">{item.quantity}</span>
                        <button
                          type="button"
                          onClick={() => updateCartQuantity(item.id, 1)}
                          className="flex h-8 w-8 items-center justify-center text-lg font-semibold text-black"
                          aria-label={`Increase quantity of ${item.name}`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeFromCart(item.id)}
                        className="text-sm font-semibold text-black transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}

                <div className="rounded-2xl border border-white/10 bg-white/10 p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-black">Subtotal</span>
                    <span className="text-lg font-bold">{formatPrice(subtotal)}</span>
                  </div>
                  <p className="mt-2 text-sm text-black">
                    Fast delivery and live order tracking are included.
                  </p>
                </div>

                <Link
                  to="/checkout"
                  className="block w-full rounded-full bg-orange-500 px-4 py-3 text-center text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Proceed to checkout
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
