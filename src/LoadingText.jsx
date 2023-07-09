import styles from "./LoadingText.module.css";

export default function LoadingText() {
  return (
    <div className={styles.loadingContainer}>
      <div className={styles.loadingBubble}></div>
      <div className={styles.loadingBubble}></div>
      <div className={styles.loadingBubble}></div>
    </div>
  );
}
