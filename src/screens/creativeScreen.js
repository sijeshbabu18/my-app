import styles from "./creativeScreen.module.scss";

function CreativeScreen() {
  return (
    <div className={styles.creativeScreen}>
      {/* Left side section: this is the main card containing the virtual ID info */}
      <div className={styles.header}>
        
      </div>

      {/* Right side content area */}
      <div className={styles.content}>
        {/* This section contains the "your insights" card block */}
        {/* <div className={styles.contents}>
          your insights
          <div className={styles.contentChild}>
            <div className={styles.contentChildCard}>
              <div className={styles.biometricsContent}>
                <span className={styles.biometricsHeading}>Biometrics</span>
                <div className={styles.biometricsMessage}>
                  content cajjaskjdas aasasfk adfdfk dfsdsm dfdslldfsd
                </div>
                <span className={styles.lockBiometrics}>
                  Lock Biometrics
                  <svg viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M4 10h11M10 5l5 5-5 5" />
                  </svg>
                </span>
              </div>
              <div>image</div>
            </div>
            <div className={styles.contentChildBottomCard}>
              <div className={styles.insight}>
                <span className={styles.insightValue}>6</span>
                <span className={styles.insightLabel}>Identity uses</span>
              </div>
              <div className={styles.insight}>
                <span className={styles.insightValue}>0</span>
                <span className={styles.insightLabel}>
                  Failed authentications
                </span>
              </div>
              <div className={styles.insight}>
                <span className={styles.insightValue}>6</span>
                <span className={styles.insightLabel}>Security changes</span>
              </div>
            </div>
          </div>
        </div> */}
      </div>
    </div>
  );
}

export default CreativeScreen;
