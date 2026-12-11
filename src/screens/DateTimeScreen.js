import { useState } from "react";
import { ConfigProvider, TimePicker } from "antd";
import dayjs from "dayjs";
import styles from "./DateTimeScreen.module.scss";

const initialTime = () => dayjs().hour(0).minute(0).second(0);

function DateTimeScreen() {
  const [isUrdu, setIsUrdu] = useState(false);
  const [confirmedTime, setConfirmedTime] = useState(null);
  const [draftTime, setDraftTime] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [keyboardStep, setKeyboardStep] = useState(1);
  const [openFaq, setOpenFaq] = useState(null);

  const openPicker = () => {
    setDraftTime(confirmedTime || initialTime());
    setKeyboardStep(1);
    setIsOpen(true);
  };

  const handleCancel = () => {
    setDraftTime(null);
    setIsOpen(false);
  };

  const handleChoose = () => {
    if (draftTime?.isValid()) {
      setConfirmedTime(draftTime);
      setDraftTime(null);
      setIsOpen(false);
    }
  };

  const handleFaqKeyDown = (event, faqId) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setOpenFaq((currentFaq) => (currentFaq === faqId ? null : faqId));
    }
  };

  const handleKeyDown = (event) => {
    if (!isOpen) {
      if (event.key === "Enter" || event.key === "ArrowDown") {
        event.preventDefault();
        openPicker();
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      handleCancel();
      return;
    }

    if (event.key === "Tab" || event.key === "Enter") {
      if (keyboardStep === 4 && event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
        handleChoose();
        return;
      }

      if (keyboardStep === 5 && event.key === "Enter") {
        event.preventDefault();
        event.stopPropagation();
        handleCancel();
        return;
      }

      event.preventDefault();
      event.stopPropagation();
      setKeyboardStep((step) => {
        if (event.key === "Tab" && event.shiftKey) {
          return step > 1 ? step - 1 : 5;
        }
        return step < 5 ? step + 1 : 1;
      });
      return;
    }

    const unitByStep = { 1: "hour", 2: "minute", 3: "second" }[keyboardStep];
    if (unitByStep && (event.key === "ArrowUp" || event.key === "ArrowDown")) {
      event.preventDefault();
      event.stopPropagation();
      const direction = event.key === "ArrowUp" ? -1 : 1;
      setDraftTime((time) =>
        (time || initialTime()).add(direction, unitByStep),
      );
    }
  };

  return (
    <div className={styles.dateTimeScreen}>
      <div className={styles.pickerArea} aria-label="Time picker">
        <div className={styles.languageSwitcher}>
          <button
            type="button"
            className={styles.languageButton}
            onClick={() => setIsUrdu((current) => !current)}
          >
            {isUrdu ? "English" : "اردو"}
          </button>
        </div>
        <ConfigProvider direction={isUrdu ? "rtl" : "ltr"}>
          <TimePicker
            aria-label="Select time"
            className={styles.timePicker}
            format="HH:mm:ss"
            changeOnBlur={false}
            showNow={false}
            value={isOpen ? draftTime : confirmedTime}
            placeholder="Select time"
            onClick={(event) => {
              event.stopPropagation();
              if (!isOpen) openPicker();
            }}
            onOpenChange={(open) => {
              if (open && !isOpen) openPicker();
              if (!open && isOpen) handleCancel();
            }}
            onCalendarChange={setDraftTime}
            onChange={setDraftTime}
            open={isOpen}
            allowClear={false}
            onKeyDown={handleKeyDown}
            panelRender={(panel) => (
              <div
                className={`${styles.timePickerPanelWrapper} ${styles[`keyboardStep${keyboardStep}`]}`}
              >
                {panel}
                <div className={styles.timePickerPopup}>
                  <button
                    type="button"
                    className={`${styles.pickerButton} ${keyboardStep === 5 ? styles.keyboardFocusedButton : ""}`}
                    onClick={handleCancel}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className={`${styles.pickerButton} ${styles.chooseButton} ${keyboardStep === 4 ? styles.keyboardFocusedButton : ""}`}
                    onClick={handleChoose}
                    disabled={!draftTime?.isValid()}
                  >
                    Choose
                  </button>
                </div>
              </div>
            )}
          />
        </ConfigProvider>
      </div>

      <div
        className={styles.insightsPanel}
        role="complementary"
        aria-labelledby="insights-title"
      >
        <div
          id="insights-title"
          className={styles.insightsTitle}
          role="heading"
          aria-level="1"
        >
          Your Aadhaar Insights
        </div>

        <div className={styles.biometricsCard} aria-label="Biometrics insight">
          <div className={styles.biometricsCopy}>
            <div className={styles.cardEyebrow}>Biometrics</div>
            <div className={styles.biometricsMessage}>
              Your biometrics are rarely used. It’s safer to lock biometrics
              when you don’t need them.
            </div>
            <div className={styles.lockLink}>
              Lock Biometrics
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="M4 10h11M10 5l5 5-5 5" />
              </svg>
            </div>
          </div>
          <svg
            className={styles.fingerprint}
            viewBox="0 0 56 56"
            fill="none"
            role="img"
            aria-label="Fingerprint"
          >
            <path d="M28 5C16 5 7 14 7 26" />
            <path d="M28 10C19 10 12 17 12 26c0 12 3 19 8 25" />
            <path d="M28 15c-6 0-11 5-11 11 0 9 2 15 6 20" />
            <path d="M28 20c-4 0-6 3-6 6 0 8 2 13 5 17" />
            <path d="M28 5c12 0 21 9 21 21 0 6-1 11-3 16" />
            <path d="M28 10c9 0 16 7 16 16 0 8-1 15-4 21" />
            <path d="M28 15c6 0 11 5 11 11 0 10-1 17-4 23" />
            <path d="M28 20c4 0 6 3 6 6 0 10-1 16-3 21" />
          </svg>
        </div>

        <div className={styles.metrics}>
          <div className={styles.metric}>
            <div className={styles.metricValue}>6</div>
            <div className={styles.metricLabel}>Identity uses</div>
            <div className={styles.metricPeriod}>last 30 days</div>
          </div>
          <div className={styles.metric}>
            <div className={styles.metricValue}>0</div>
            <div className={styles.metricLabel}>Failed authentications</div>
            <div className={styles.metricPeriod} aria-hidden="true">
              &nbsp;
            </div>
          </div>
          <div className={styles.metric}>
            <div className={styles.metricValue}>6</div>
            <div className={styles.metricLabel}>Security changes</div>
            <div className={styles.metricPeriod} aria-hidden="true">
              &nbsp;
            </div>
          </div>
        </div>

        <div className={styles.questions} aria-labelledby="questions-title">
          <div id="questions-title" role="heading" aria-level="2">
            Have questions?
          </div>
          <div className={styles.faq}>
            <div
              id="history-question"
              role="button"
              tabIndex={0}
              aria-expanded={openFaq === "history"}
              aria-controls="history-answer"
              onClick={() =>
                setOpenFaq((currentFaq) =>
                  currentFaq === "history" ? null : "history",
                )
              }
              onKeyDown={(event) => handleFaqKeyDown(event, "history")}
            >
              How far back can I view my history?
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m5 8 5 5 5-5" />
              </svg>
            </div>
            <div id="history-answer" hidden={openFaq !== "history"}>
              You can view your identity history for the last 6 months. Older
              activity may no longer be available.
            </div>
          </div>
          <div className={styles.faq}>
            <div
              id="security-question"
              role="button"
              tabIndex={0}
              aria-expanded={openFaq === "security"}
              aria-controls="security-answer"
              onClick={() =>
                setOpenFaq((currentFaq) =>
                  currentFaq === "security" ? null : "security",
                )
              }
              onKeyDown={(event) => handleFaqKeyDown(event, "security")}
            >
              What are security changes?
              <svg viewBox="0 0 20 20" aria-hidden="true">
                <path d="m5 8 5 5 5-5" />
              </svg>
            </div>
            <div id="security-answer" hidden={openFaq !== "security"}>
              Security changes include updates to the settings that help
              protect your Aadhaar account.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DateTimeScreen;
