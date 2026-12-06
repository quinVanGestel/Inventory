import { useEffect, useState } from 'react';
import './App.css'

export default function App(): React.JSX.Element {
    // let response: Promise<string> = FetchData();
    let [message, setMessage] = useState("Can't find the data :(");
    let [error, setError] = useState("Aw balls, got an error");

    useEffect(() => {
        FetchData()
            .then(setMessage)
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "It no worky but at least useEffect told me that rather than it just defaulting ig");
            });
    }, []);

    if (error) {
        return <div>Error: {error}</div>;
    }

    return <div>{message}</div>;
}

async function FetchData(): Promise<string> {
    let response: Response = await fetch("http://localhost:3000/");

    if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
    }
    let thingToReturn: string = "If you are seeing this, something has gone wrong.";
    thingToReturn = (await response.json()) as string;

    return thingToReturn;
}
