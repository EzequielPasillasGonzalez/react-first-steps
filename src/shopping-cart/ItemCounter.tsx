import { useState } from "react";

// import "./ItemCounter.css";
import styles from "./ItemCounter.module.css";

interface Props {
  productName: string;
  productoQuantity?: number;
}

export const ItemCounter = ({ productName, productoQuantity = 1 }: Props) => {
  // **   Aqui siempre van los hooks
  const [count, setCount] = useState(productoQuantity);

  const handleAdd = (value: number) => {
    setCount(count + value);
  };
  const handleSuctract = (value: number) => {
    setCount(count - value);
  };

  return (
    <section
      className={styles.itemRow}
      //   className={styles["item-row"]}
      //   style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}
    >
      <span
        // className="item-text"
        className={styles["item-text"]}
        style={{ color: count === 1 ? "red" : "black" }}
      >
        {productName}
      </span>

      <button onClick={() => handleSuctract(1)}>-1</button>
      <span>{count}</span>
      <button onClick={() => handleAdd(1)}>+1</button>
    </section>
  );
};
