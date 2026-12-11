import { useEffect, useRef, useState } from "react";
import { ConfigProvider, DatePicker } from "antd";
import dayjs from "dayjs";
import advancedFormat from "dayjs/plugin/advancedFormat";
import customParseFormat from "dayjs/plugin/customParseFormat";
import isSameOrAfter from "dayjs/plugin/isSameOrAfter";
import isoWeek from "dayjs/plugin/isoWeek";
import localeData from "dayjs/plugin/localeData";
import weekday from "dayjs/plugin/weekday";
import weekOfYear from "dayjs/plugin/weekOfYear";
import weekYear from "dayjs/plugin/weekYear";
import styles from "./CustomDatePicker.module.scss";

dayjs.extend(isSameOrAfter);
dayjs.extend(customParseFormat);
dayjs.extend(advancedFormat);
dayjs.extend(weekday);
dayjs.extend(localeData);
dayjs.extend(weekOfYear);
dayjs.extend(weekYear);
dayjs.extend(isoWeek);

function CustomDatePicker({
  label,
  name,
  required = false,
  disabled = false,
  placeholder,
  error,
  onChange,
  onBlur,
  format = "DD-MM-YYYY",
  initialValue = null,
  disableToday = false,
  clearData = false,
  customHandleChoose,
  minDate = null,
}) {
  const [draftDate, setDraftDate] = useState(initialValue);
  const [confirmedDate, setConfirmedDate] = useState(initialValue);
  const [isOpen, setIsOpen] = useState(false);
  const datePickerRef = useRef(null);
  const isManualClose = useRef(false);
  const isDateSelected = useRef(false);

  const disabledDate = (current) => {
    if (!current) return true;

    try {
      if (disableToday && current.isSameOrAfter(dayjs(), "day")) {
        return true;
      }
      if (current.isAfter(dayjs(), "day")) {
        return true;
      }
      if (minDate && current.isBefore(dayjs(minDate), "day")) {
        return true;
      }
      return false;
    } catch (error) {
      return false;
    }
  };

  useEffect(() => {
    if (clearData) {
      setConfirmedDate(null);
      setDraftDate(null);
    }
  }, [clearData]);

  const restoreFocus = () => {
    setTimeout(() => {
      datePickerRef.current?.focus();
    }, 0);
  };

  const handleChoose = () => {
    isManualClose.current = true;
    const chosenDate = draftDate || null;
    setConfirmedDate(chosenDate);

    if (customHandleChoose) {
      customHandleChoose({
        draftDate: chosenDate,
        confirmedDate: chosenDate,
        setConfirmedDate,
        setDraftDate,
        setIsOpen,
        onChange,
        onBlur,
        format,
      });
    } else if (onChange) {
      onChange(chosenDate);
    }

    setIsOpen(false);
    restoreFocus();
  };

  const handleCancel = () => {
    isManualClose.current = true;
    setDraftDate(confirmedDate || null);
    setIsOpen(false);
    restoreFocus();
  };

  return (
    <ConfigProvider direction="ltr">
      <div className={styles.datePickerWrapper} dir="ltr">
        {label && (
          <label htmlFor={name} className={styles.label}>
            {label}
            {required && <span className={styles.required}>*</span>}
          </label>
        )}
        <DatePicker
          ref={datePickerRef}
          id={name}
          name={name}
          className={`${styles.datePicker} ${error ? styles.error : ""}`}
          disabled={disabled}
          placeholder={placeholder}
          status={error ? "error" : undefined}
          format={format}
          inputReadOnly
          allowClear={false}
          value={isOpen ? draftDate : confirmedDate}
          open={isOpen}
          onOpenChange={(open) => {
            if (!open) {
              if (isManualClose.current) {
                isManualClose.current = false;
              } else if (isDateSelected.current) {
                isDateSelected.current = false;
                setIsOpen(true);
              } else {
                handleCancel();
              }
            }
          }}
          getPopupContainer={(trigger) => trigger.parentElement}
          disabledDate={disabledDate}
          onFocus={(event) => {
            event.stopPropagation();
          }}
          onBlur={onBlur}
          onClick={(event) => {
            event.stopPropagation();
            if (!isOpen) {
              setIsOpen(true);
              if (!draftDate) {
                const today = dayjs();
                const defaultDate = disabledDate(today) ? null : today;
                setDraftDate(confirmedDate || defaultDate);
              }
            }
          }}
          onCalendarChange={(date) => {
            isDateSelected.current = true;
            setDraftDate(date);
          }}
          onChange={(date) => {
            isDateSelected.current = true;
            setDraftDate(date);
          }}
          onKeyDown={(event) => {
            if (!isOpen) {
              if (event.key === "Enter" || event.key === "ArrowDown") {
                event.preventDefault();
                event.stopPropagation();
                setIsOpen(true);
                const today = dayjs();
                const defaultDate = disabledDate(today) ? null : today;
                setDraftDate(confirmedDate || defaultDate);
              }
              return;
            }

            const currentBaseDate = draftDate || confirmedDate || dayjs();
            let nextDate = null;

            switch (event.key) {
              case "Enter":
                event.preventDefault();
                event.stopPropagation();
                if (draftDate && !disabledDate(draftDate)) {
                  handleChoose();
                } else if (!draftDate) {
                  handleCancel();
                }
                break;

              case "Escape":
                event.preventDefault();
                event.stopPropagation();
                event.nativeEvent?.stopImmediatePropagation?.();
                handleCancel();
                break;

              case "Tab":
                event.stopPropagation();
                event.nativeEvent?.stopImmediatePropagation?.();
                handleCancel();
                break;

              case "ArrowDown":
                event.preventDefault();
                nextDate = currentBaseDate.add(7, "day");
                break;

              case "ArrowUp":
                event.preventDefault();
                nextDate = currentBaseDate.subtract(7, "day");
                break;

              case "ArrowRight":
                event.preventDefault();
                nextDate = currentBaseDate.add(1, "day");
                break;

              case "ArrowLeft":
                event.preventDefault();
                nextDate = currentBaseDate.subtract(1, "day");
                break;

              default:
                break;
            }

            if (nextDate && !disabledDate(nextDate)) {
              setDraftDate(nextDate);
            }
          }}
          panelRender={(panelNode) => (
            <div className={styles.customPanelWrapper}>
              <div className="bhashini-skip-translation notranslate">
                {panelNode}
              </div>
              <div className={styles.datePickerPopup}>
                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={handleCancel}
                >
                  Cancel
                </button>
                <button
                  type="button"
                  className={styles.chooseButton}
                  onClick={handleChoose}
                  disabled={!draftDate || disabledDate(draftDate)}
                >
                  Choose
                </button>
              </div>
            </div>
          )}
        />
        {error && <div className={styles.errorText}>{error}</div>}
      </div>
    </ConfigProvider>
  );
}

export default CustomDatePicker;
