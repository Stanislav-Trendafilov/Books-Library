import styles from "./statusPage.module.css";

interface LoadingProps {
  loadingText: string;
}

export function Loading({ loadingText }: LoadingProps) {
  return (
    <div className={styles.statusPage}>
      <div className={styles.spinner}></div>
      <p className={styles.statusText}>{loadingText}</p>
    </div>
  );
}
