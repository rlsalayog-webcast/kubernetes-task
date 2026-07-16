import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import App from "./App";

describe("Counter", () => {
  test("starts at 0", () => {
    render(<App />);
    expect(screen.getByText("0")).toBeInTheDocument();
  });

  test("increments the counter", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole("button", { name: /add/i }));

    expect(screen.getByText("1")).toBeInTheDocument();
  });

  test("does not decrement below 0", async () => {
    const user = userEvent.setup();

    render(<App />);

    await user.click(screen.getByRole("button", { name: /subtract/i }));

    expect(screen.getByText("0")).toBeInTheDocument();
  });
});