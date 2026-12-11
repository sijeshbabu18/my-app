import { render, screen } from '@testing-library/react';
import App from './App';

test("loads the history screen by default", () => {
  render(<App />);

  expect(screen.getByRole("heading", { name: "History" })).toBeInTheDocument();
  expect(screen.getByRole("combobox", { name: "Select range" })).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: "Fetch history" }),
  ).toBeDisabled();
});
