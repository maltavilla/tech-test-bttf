import { useRef, useState } from "react";
import { formatPrice } from "./format-price";
import { cents, SAGA_TITLE, type Cents } from "./pricing/catalog";
import { computePrice } from "./pricing/compute-price";
import { parseCart } from "./pricing/parse-cart";

// The badge color lets the seller spot a title that was not read as the saga.
const CATEGORIES = {
  saga: { label: "Saga", badge: "bg-amber-100 text-amber-800" },
  other: { label: "Autre film", badge: "bg-slate-100 text-slate-700" },
  lookalike: { label: "À vérifier", badge: "bg-red-100 text-red-800" },
};

export function App() {
  const [cartText, setCartText] = useState("");
  const cartRef = useRef<HTMLTextAreaElement>(null);
  const price = computePrice(parseCart(cartText));
  const linesToCheck = price.lines.filter(
    (line) => line.movie.kind === "lookalike",
  ).length;

  function startNewCustomer() {
    setCartText("");
    cartRef.current?.focus();
  }

  return (
    <div className="min-h-screen bg-slate-100 pb-32 text-slate-900 md:pb-0">
      <main className="mx-auto max-w-5xl px-4 py-10">
        <header className="mb-8">
          <p className="text-sm font-semibold text-amber-700">Caisse</p>
          <h1 className="text-3xl font-bold">Calculateur de prix DVD</h1>
          <p className="mt-2 text-slate-600">
            Saisissez les films achetés : le prix se calcule pendant la frappe.
          </p>
        </header>

        <div className="grid items-start gap-6 md:grid-cols-2">
          <section className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-6">
            <label htmlFor="cart" className="block font-semibold">
              Panier, un film par ligne
            </label>
            <p id="cart-help" className="mt-1 text-sm text-slate-600">
              Par exemple « Back to the Future 1 », « Back to the Future Part II
              » ou « La chèvre ».
            </p>
            <textarea
              id="cart"
              ref={cartRef}
              autoFocus
              aria-describedby="cart-help"
              rows={10}
              placeholder={"Back to the Future 1\nLa chèvre"}
              value={cartText}
              onChange={(event) => setCartText(event.target.value)}
              className="mt-3 w-full resize-y rounded-lg border border-slate-300 p-3 focus:outline-2 focus:outline-offset-2 focus:outline-amber-600"
            />
            <button
              type="button"
              onClick={startNewCustomer}
              className="mt-3 rounded-lg bg-slate-900 px-4 py-2 font-semibold text-white hover:bg-slate-700 focus:outline-2 focus:outline-offset-2 focus:outline-amber-600"
            >
              Nouveau client
            </button>
          </section>

          <section className="rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-6">
            {/* Fixed column widths: the columns do not move while the seller types. */}
            <table className="w-full table-fixed text-left text-sm sm:text-base">
              <caption className="mb-3 text-left text-base font-semibold">
                Détail du prix
              </caption>
              <colgroup>
                <col />
                <col className="w-20 sm:w-24" />
                <col className="w-20 sm:w-24" />
              </colgroup>
              <thead className="text-sm text-slate-500">
                <tr className="border-b border-slate-200">
                  <th scope="col" className="pb-2 font-medium">
                    Film
                  </th>
                  <th scope="col" className="pb-2 font-medium">
                    Catégorie
                  </th>
                  <th scope="col" className="pb-2 text-right font-medium">
                    Prix
                  </th>
                </tr>
              </thead>
              <tbody>
                {price.lines.length === 0 && (
                  <tr>
                    <td colSpan={3} className="py-6 text-center text-slate-500">
                      Le panier est vide.
                    </td>
                  </tr>
                )}
                {price.lines.map((line, index) => {
                  const category = CATEGORIES[line.movie.kind];
                  // A row only shows its line and keeps no state: the index
                  // is a safe key, and two identical lines need no other.
                  return (
                    <tr key={index} className="border-b border-slate-100">
                      <td className="py-2 pr-3 break-words">
                        {line.movie.kind === "saga"
                          ? `${SAGA_TITLE} ${line.movie.episode}`
                          : line.movie.title}
                      </td>
                      <td className="py-2">
                        <span
                          className={`rounded-full px-2 py-0.5 text-xs font-medium whitespace-nowrap ${category.badge}`}
                        >
                          {category.label}
                        </span>
                      </td>
                      <td className="py-2 text-right whitespace-nowrap tabular-nums">
                        {formatPrice(line.price)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
              <tfoot>
                <SummaryRow
                  label="Sous-total saga"
                  amount={price.sagaSubtotal}
                />
                {price.discount > 0 && (
                  <SummaryRow
                    label={`Remise de ${price.discountPercent} % sur la saga`}
                    amount={cents(-price.discount)}
                  />
                )}
                <SummaryRow
                  label="Autres films"
                  amount={price.otherMoviesSubtotal}
                />
              </tfoot>
            </table>
            {/* Fixed at the bottom of small screens, so that the total stays in view. */}
            <div
              role="status"
              className="fixed inset-x-0 bottom-0 z-10 border-t border-slate-200 bg-white px-4 py-3 shadow-lg md:static md:mt-2 md:px-0 md:pt-4 md:pb-0 md:shadow-none"
            >
              <p className="flex items-baseline justify-between text-2xl font-bold">
                <span>Total</span>{" "}
                <span className="tabular-nums">{formatPrice(price.total)}</span>
              </p>
              {linesToCheck > 0 && (
                <p className="mt-2 rounded-lg bg-red-50 p-2 text-sm text-red-800">
                  {linesToCheckWarning(linesToCheck)}
                </p>
              )}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

function linesToCheckWarning(count: number): string {
  const s = count > 1 ? "s" : "";
  return `${count} ligne${s} à vérifier : facturée${s} comme autre film. Corrigez le titre s'il s'agit d'un volet de la saga.`;
}

function SummaryRow({ label, amount }: { label: string; amount: Cents }) {
  return (
    <tr>
      <th scope="row" colSpan={2} className="py-1.5 font-normal text-slate-600">
        {label}
      </th>
      <td className="py-1.5 text-right whitespace-nowrap tabular-nums">
        {formatPrice(amount)}
      </td>
    </tr>
  );
}
