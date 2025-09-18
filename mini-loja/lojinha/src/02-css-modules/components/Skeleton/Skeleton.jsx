import styles from "./Skeleton.module.css";

function Skeleton() {
  return (
    <div className={styles.card}>
      <div className={styles.image}></div>
      <div className={styles.content}>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.line}></div>
        <div className={styles.button}></div>
      </div>
    </div>
  );
}

export default Skeleton;
