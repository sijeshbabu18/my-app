import { useEffect, useState } from "react";
import styles from "./cardScreen.module.scss";

function useMediaQuery(query) {
  const [matches, setMatches] = useState(
    () => window.matchMedia(query).matches,
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    const updateMatches = (event) => setMatches(event.matches);

    mediaQuery.addEventListener("change", updateMatches);
    return () => mediaQuery.removeEventListener("change", updateMatches);
  }, [query]);

  return matches;
}

function CardScreen() {
  const isMobile = useMediaQuery("(max-width: 768px)");
  return (
    <main className={styles.cardScreen}>
      <section className={styles.leftPanel} aria-label="Main content">
        <>
          {!isMobile ? (
            <div className={styles.container}>
              <div className={styles.iconContainer}>icon</div>
              <div className={styles.content}>
                <span>title</span>
                <div>
                  <span>conternnnn</span> <span>.</span>
                  <span>tttrtrtrtr</span>
                  <span>.</span>
                  <span>tttrtrtrtr</span>
                </div>
              </div>
              <div className={styles.statusSection}>
                <span className={styles.statusSectionContainer}>completed</span>
              </div>
              <div className={styles.lastIconContainer}>last icon</div>
            </div>
          ) : (
            <div className={styles.mobileContainer}>
              <div className={styles.mobileIconContainer}>
                <div>icon</div>
                <div className={styles.rightIconContainer}>
                  <div className={styles.statusSection}>
                    <span className={styles.statusSectionContainer}>
                      completed
                    </span>
                  </div>
                  <div>icon</div>
                  <div>icon</div>
                </div>
              </div>
              <div>content</div>
              <div>content</div>
              <div>content</div>
            </div>
          )}
        </>
      </section>
      <aside className={styles.rightPanel} aria-label="Side content" />
    </main>
  );
}

export default CardScreen;
