import { fireEvent, render, screen } from "@testing-library/react";
import CustomDatePicker from "./CustomDatePicker";

test("calls onBlur when the date input loses focus", () => {
  const onBlur = jest.fn();
  render(
    <CustomDatePicker label="Start date" name="startDate" onBlur={onBlur} />,
  );

  fireEvent.blur(screen.getByRole("textbox", { name: "Start date" }));

  expect(onBlur).toHaveBeenCalledTimes(1);
});
