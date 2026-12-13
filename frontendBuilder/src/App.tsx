//#region Imports
import { useEffect, useState } from 'react';
import './App.css';
//#endregion

//#region Types
type ItemsInStockIndividual = {
  id: number;
  itemTypeId: number;
  name: string;
  description: string;
  purchaseDate: string;
  expirationDate: string;
};
//#endregion

//#region Exporter
export default function App(): React.JSX.Element {
  const [items, error] = useFetchItemsInStockIndividual();

  return (
    <main>
      <p>Frontend version 0.1a</p>
      <h1>AI: Items in stock</h1>

      {error ? (
        <p role="alert">{error}</p>
      ) : items.length === 0 ? (
        <p>AI: No items found.</p>
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.id}>
              <h2>AI: {item.name}</h2>
              <p>AI: {item.description}</p>
              <p>AI: Item type ID: {item.itemTypeId}</p>
              <p>AI: Purchase date: {item.purchaseDate}</p>
              <p>AI: Expiration date: {item.expirationDate}</p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
//#endregion

//#region Page builders

//#endregion

//#region Data handling
function useFetchItemsInStockIndividual(): [ItemsInStockIndividual[], string] {
  const [items, setItems] = useState<ItemsInStockIndividual[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchItemsInStockIndividual()
      .then(setItems)
      .catch((err: unknown) => {
        setError(
          err instanceof Error
            ? err.message
            : 'AI: The request failed for an unknown reason.'
        );
      });
  }, []);

  return [items, error];
}

async function fetchItemsInStockIndividual(): Promise<ItemsInStockIndividual[]> {
  const response = await fetch(
    `http://localhost:${import.meta.env.VITE_API_PORT}/ItemsInStockIndividual`
  );

  if (!response.ok) {
    throw new Error(`AI: Request failed with status ${response.status}.`);
  }

  return (await response.json()) as ItemsInStockIndividual[];
}
//#endregion
