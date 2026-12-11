import { useId } from "react";
import { Select } from "antd";
import CustomDatePicker from "./CustomDatePicker";
import styles from "./DateRangeSelector.module.scss";

function DateRangeSelector({
  title = "Please select a date range to fetch history records",
  dropDownLabel = "Select range",
  dropDownPlaceHolder = "Select range",
  dropdownList = [],
  dropDownValue,
  onDropdownChange,
  startDate,
  startDateLabel = "Enter Start Date",
  endDate,
  endDateLabel = "Enter End Date",
  endDateMinDate = startDate,
  clearEndDate = false,
  dropDownRequired,
  startDateRequired,
  onStartDateChange,
  onStartDateBlur,
  onEndDateChange,
  onEndDateBlur,
  endDateRequired,
  onButtonClick,
  error,
}) {
  const dropdownId = useId();
  const isCustomRange = dropDownValue?.value === "CR";
  const isFetchDisabled =
    !dropDownValue || (isCustomRange && (!startDate || !endDate));

  return (
    <div className={styles.container}>
      <div className={styles.title}>{title}</div>
      <div className={styles.datePickerContainer}>
        <div className={styles.dropDownContainer}>
          <label className={styles.label} htmlFor={dropdownId}>
            {dropDownLabel}
            {dropDownRequired && <span className={styles.required}>*</span>}
          </label>
          <Select
            id={dropdownId}
            className={styles.dropdown}
            aria-label={dropDownLabel}
            aria-required={dropDownRequired || undefined}
            placeholder={dropDownPlaceHolder}
            options={dropdownList}
            labelInValue
            value={dropDownValue}
            status={error ? "error" : undefined}
            onChange={onDropdownChange}
          />
        </div>
        <div className={styles.dropDownContainerEmptyDiv} />
      </div>
      {isCustomRange && (
        <div className={styles.datePickerContainer}>
          <div className={styles.datePickerSection}>
            <CustomDatePicker
              name="startDate"
              label={startDateLabel}
              required={startDateRequired}
              onChange={onStartDateChange}
              onBlur={onStartDateBlur}
            />
          </div>
          <div className={styles.datePickerSection}>
            <CustomDatePicker
              name="endDate"
              label={endDateLabel}
              minDate={endDateMinDate}
              clearData={clearEndDate}
              required={endDateRequired}
              onChange={onEndDateChange}
              onBlur={onEndDateBlur}
            />
          </div>
        </div>
      )}
      <div>
        <button
          type="button"
          onClick={onButtonClick}
          disabled={isFetchDisabled}
          className={styles.fetchButton}
        >
          Fetch history
        </button>
      </div>
      {error && (
        <div className={styles.errorText} role="alert">
          {error}
        </div>
      )}
    </div>
  );
}

export default DateRangeSelector;
