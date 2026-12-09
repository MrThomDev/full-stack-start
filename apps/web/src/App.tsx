import { ColorGrid } from "./components/ColorGrid/ColorGrid.tsx";
import { CounterCard } from "./components/CounterCard/CounterCard.tsx";
import { Header } from "./components/Header/Header.tsx";
import { Typography } from "./components/Typography/Typography.tsx";
import styles from "./App.module.css";

export function App() {
  return (
    <>
      <Header />
      <main className={styles.main}>
        <CounterCard />
        <ColorGrid />
        <Typography />
      </main>
    </>
  );
}
