import { fireEvent, render, screen } from "@testing-library/react";
import HistoryScreen from "./HistoryScreen";

jest.mock("../components/DateRangeSelector", () => {
  const dayjs = require("dayjs");

  return function MockDateRangeSelector(props) {
    return (
      <div>
        <button
          type="button"
          onClick={() => props.onDropdownChange({ value: "CR" })}
        >
          Choose custom range
        </button>
        <button
          type="button"
          onClick={() => props.onEndDateChange(dayjs("2026-11-25"))}
        >
          Set end date
        </button>
        <button
          type="button"
          onClick={() => props.onStartDateChange(dayjs("2026-11-26"))}
        >
          Set later start date
        </button>
        <output data-testid="end-date">
          {props.endDate ? props.endDate.format("DD MMM") : "empty"}
        </output>
        <output data-testid="clear-end-date">
          {String(props.clearEndDate)}
        </output>
      </div>
    );
  };
});

test("clears the end date when the start date is later", () => {
  render(<HistoryScreen />);

  fireEvent.click(screen.getByRole("button", { name: "Choose custom range" }));
  fireEvent.click(screen.getByRole("button", { name: "Set end date" }));
  expect(screen.getByTestId("end-date")).toHaveTextContent("25 Nov");

  fireEvent.click(screen.getByRole("button", { name: "Set later start date" }));

  expect(screen.getByTestId("end-date")).toHaveTextContent("empty");
  expect(screen.getByTestId("clear-end-date")).toHaveTextContent("true");
});
