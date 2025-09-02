import Image from "next/image";
import styles from "./page.module.css";
import Link from "next/link";

export default function Home() {
  return (
  <main> <Link href="/signup"><div className={styles.signup}>Sign Up</div></Link></main>
  );
}
