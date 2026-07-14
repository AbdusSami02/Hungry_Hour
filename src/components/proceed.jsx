import { Link } from "react-router-dom";

export default function Proceed({ cartItems = [], subtotal = 0 }) {
  const deliveryFee = subtotal > 0 ? 3.5 : 0;
  const total = subtotal + deliveryFee;

  return (
    <section className="px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="mx-auto max-w-7xl rounded-4xl bg-white p-6 shadow-lg sm:p-8 lg:p-10">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-orange-500">
              Checkout
            </p>
            <h2 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">
              Review your order
            </h2>
          </div>
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full border border-orange-200 px-4 py-2 text-sm font-semibold text-orange-600 transition hover:bg-orange-50"
          >
            Back to menu
          </Link>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="space-y-4">
            <div className="rounded-3xl border border-orange-100 bg-orange-50 p-5">
              <h3 className="text-xl font-bold text-slate-900">Delivery details</h3>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <label className="block text-sm font-medium text-slate-700">
                  Full name
                  <input
                    type="text"
                    placeholder="Jordan Lee"
                    className="mt-2 w-full rounded-2xl border border-orange-200 bg-white px-3 py-3 text-sm outline-none"
                  />
                </label>
                <label className="block text-sm font-medium text-slate-700">
                  Phone number
                  <input
                    type="text"
                    placeholder="(555) 010-2222"
                    className="mt-2 w-full rounded-2xl border border-orange-200 bg-white px-3 py-3 text-sm outline-none"
                  />
                </label>
              </div>
              <label className="mt-4 block text-sm font-medium text-slate-700">
                Delivery address
                <input
                  type="text"
                  placeholder="123 Flavor Avenue"
                  className="mt-2 w-full rounded-2xl border border-orange-200 bg-white px-3 py-3 text-sm outline-none"
                />
              </label>
            </div>

            <div className="rounded-3xl border border-orange-100 bg-white p-5 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900">Payment method</h3>
              <div className="mt-4 space-y-3">
                <label className="flex items-center gap-3 rounded-2xl border border-orange-100 px-3 py-3 text-sm font-medium text-slate-700">
                  <input type="radio" name="payment" defaultChecked />
                  Credit / Debit Card
                </label>
                <label className="flex items-center gap-3 rounded-2xl border border-orange-100 px-3 py-3 text-sm font-medium text-slate-700">
                  <input type="radio" name="payment" />
                  Cash on delivery
                </label>
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-orange-100 bg-slate-900 p-5 text-white shadow-lg">
            <h3 className="text-xl font-bold">Order summary</h3>

            {cartItems.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/10 p-4 text-sm text-slate-300">
                Your cart is empty. Add a few favorites from the menu first.
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                {cartItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between rounded-2xl bg-white/10 px-3 py-3">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-sm text-orange-100">Qty {item.quantity}</p>
                    </div>
                    <p className="font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}

                <div className="rounded-2xl border border-white/10 bg-white/10 p-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-300">Subtotal</span>
                    <span>${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <span className="text-slate-300">Delivery fee</span>
                    <span>${deliveryFee.toFixed(2)}</span>
                  </div>
                  <div className="mt-3 flex items-center justify-between border-t border-white/10 pt-3 text-base font-bold">
                    <span>Total</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => alert("Order placed")}
                  className="w-full rounded-full bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Place order
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
