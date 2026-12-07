//#region Imports
import { useEffect, useState } from 'react';
import './App.css'
//#endregion

//#region Page builders
export default function App(): React.JSX.Element {


    let [message, setMessage] = useState("Can't find the data :(");
    let [error, setError] = useState("");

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


    let finalPage: React.JSX.Element = <div>
        <p>The message I have been told to display today be: </p>
        <p>{message}</p>
    </div>;

    return finalPage;
}
//#endregion

//#region Data handling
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
