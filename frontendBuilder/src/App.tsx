//#region Imports
import { useEffect, useState } from 'react';
import './App.css'
//#endregion

//#region Exporter
export default function App(): React.JSX.Element {
    
    let [message, error] = useFetchData();

    let finalMessage: string;
    finalMessage = message;

    if (error) {
        finalMessage = "Error: " + error;
    }

    let finalPage: React.JSX.Element = <div>
        <p>Frontend version 1.0</p>
        <p>The message I have been told to display today be: </p>
        <p>{finalMessage}</p>
    </div>;

    return finalPage;
}
//#endregion

//#region Page Builders

//#endregion

//#region Data handling
function useFetchData(): [string, string] {
    let [message, setMessage] = useState("Can't find the data :(");
    let [error, setError] = useState("");

    useEffect(() => {
        FetchData()
            .then(setMessage)
            .catch((err: unknown) => {
                setError(err instanceof Error ? err.message : "It no worky but at least useEffect told me that rather than it just defaulting ig");
            });
    }, []);

    return [message, error];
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
//#endregion
