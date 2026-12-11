import { useState } from "react";
import DateRangeSelector from "../components/DateRangeSelector";
import styles from "./HistoryScreen.module.scss";

const dateRanges = [
  { label: "Today", value: "TODAY" },
  { label: "Last 7 days", value: "7D" },
  { label: "Last 30 days", value: "30D" },
  { label: "Custom range", value: "CR" },
];

function HistoryScreen() {
  const [dropDownValue, setDropDownValue] = useState(null);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [clearEndDate, setClearEndDate] = useState(false);

  const handleStartDateBlur = () => {};
  const handleEndDateBlur = () => {};

  const handleDropdownChange = (value) => {
    setDropDownValue(value);
    if (value?.value !== "CR") {
      setStartDate(null);
      setEndDate(null);
    }
  };

  const handleStartDateChange = (date) => {
    setStartDate(date);

    if (date && endDate && date.isAfter(endDate, "day")) {
      setEndDate(null);
      setClearEndDate(true);
      setTimeout(() => setClearEndDate(false), 0);
    }
  };

  const handleFetchHistory = () => {
    // Replace with the imported history API call when available.
  };

  return (
    <main className={styles.historyScreen}>
      <section className={styles.historyContent} aria-labelledby="history-title">
        <h1 id="history-title" className={styles.heading}>
          History
        </h1>
        <DateRangeSelector
          dropdownList={dateRanges}
          dropDownValue={dropDownValue}
          onDropdownChange={handleDropdownChange}
          startDate={startDate}
          onStartDateChange={handleStartDateChange}
          onStartDateBlur={handleStartDateBlur}
          endDate={endDate}
          clearEndDate={clearEndDate}
          onEndDateChange={setEndDate}
          onEndDateBlur={handleEndDateBlur}
          onButtonClick={handleFetchHistory}
        />
      </section>
    </main>
  );
}

export default HistoryScreen;
