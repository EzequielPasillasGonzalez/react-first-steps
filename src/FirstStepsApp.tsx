import { ItemCounter } from "./shopping-cart/itemCounter.tsx";

interface ItemInCart {
  name: string;
  productoQuantity: number;
}

const itemsInCart: ItemInCart[] = [
  { name: "Nintendo Switch 2", productoQuantity: 1 },
  { name: "Pro Controller", productoQuantity: 2 },
  { name: "Silksong", productoQuantity: 5 },
];

export function FirstStepsApp() {
  return (
    <>
      <h1>Carrito de compras</h1>
      {/* Con los parentesis indica que regresa un objeto */}
      {itemsInCart.map(({ name, productoQuantity }) => (
        <ItemCounter
          key={name}
          productName={name}
          productoQuantity={productoQuantity}
        />
      ))}
      {/* <ItemCounter productName="Nintendo Switch 2" productoQuantity={1} />
      <ItemCounter productName="Pro Controller" productoQuantity={2} />
      <ItemCounter productName="Silksong" productoQuantity={1} /> */}
    </>
  );
}
