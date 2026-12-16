import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it } from "vitest";
import { App } from "./App";

afterEach(cleanup);

async function typeCart(lines: string[]) {
  const user = userEvent.setup();
  render(<App />);
  await user.type(
    screen.getByLabelText("Panier, un film par ligne"),
    lines.join("{enter}"),
  );
  return user;
}

// Each table row as one line of text. Intl puts a no-break space before "€":
// it becomes a plain space so the expected values stay readable.
function tableLines() {
  return screen.getAllByRole<HTMLTableRowElement>("row").map((row) =>
    Array.from(row.cells, (cell) => cell.textContent)
      .join(" ")
      .replace(/\s+/g, " "),
  );
}

// The total sits outside the table, in a region that screen readers
// announce when it changes.
function totalText() {
  return screen.getByRole("status").textContent?.replace(/\s+/g, " ");
}

describe("App", () => {
  it("gives examples of titles to type, linked to the cart", () => {
    render(<App />);

    expect(
      screen.getByRole("textbox", {
        name: "Panier, un film par ligne",
        description: /« Back to the Future 1 », « Back to the Future Part II »/,
      }),
    ).toBeTruthy();
  });

  it("puts the cursor in the cart when the page opens", () => {
    render(<App />);

    expect(screen.getByLabelText("Panier, un film par ligne")).toBe(
      document.activeElement,
    );
  });

  it("empties the cart for a new customer, ready to type", async () => {
    const user = await typeCart(["BTTF 1", "La chèvre"]);

    await user.click(screen.getByRole("button", { name: "Nouveau client" }));

    const cart = screen.getByLabelText<HTMLTextAreaElement>(
      "Panier, un film par ligne",
    );
    expect(cart.value).toBe("");
    expect(cart).toBe(document.activeElement);
  });

  it("says that the cart is empty before anything is typed", () => {
    render(<App />);

    expect(tableLines()).toContain("Le panier est vide.");
  });

  it("shows the price breakdown of the typed cart", async () => {
    await typeCart([
      "Back to the Future 1",
      "Back to the Future 2",
      "Back to the Future 3",
      "La chèvre",
    ]);

    expect(tableLines()).toContain("Sous-total saga 45,00 €");
    expect(tableLines()).toContain("Remise de 20 % sur la saga -9,00 €");
    expect(tableLines()).toContain("Autres films 20,00 €");
    expect(totalText()).toBe("Total 56,00 €");
  });

  it("shows how each line of the cart was read", async () => {
    await typeCart(["back to the future 1", "BTTF 2", "La chèvre"]);

    expect(tableLines()).toContain("Back to the Future 1 Saga 15,00 €");
    expect(tableLines()).toContain("Back to the Future 2 Saga 15,00 €");
    expect(tableLines()).toContain("La chèvre Autre film 20,00 €");
  });

  it("flags a title that looks like the saga but is not recognized", async () => {
    await typeCart(["Back to the Futur 2"]);

    expect(tableLines()).toContain("Back to the Futur 2 À vérifier 20,00 €");
    expect(screen.getByText(/1 ligne à vérifier/)).toBeTruthy();
  });
});
