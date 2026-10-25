import { useState } from 'react'
import './DatabaseVisualisation.css'
import exampleData from './ExampleData.json'

function hi(): string {
    return "hi";
}

function exampleDataExample(): string {

    let thingToReturn: string = exampleData.inventory.itemsInStockIndividual[0].name;
    if (thingToReturn.length != 0)
        return thingToReturn;
    return "something went wrong with exampleDataExample";
}

type ItemsInStockIndividual = {
    id: number;
    ahId: number;
    name: string;
    description: string;
    purchaseDate: string;
    expirationDate: string;
}

function returnRow(item: ItemsInStockIndividual): React.JSX.Element {
    return <tr>
        <td className='id'>
            {item.id}
        </td>
        <td className='ahId'>
            {item.ahId}
        </td>
        <td className='name'>
            {item.name}
        </td>
        <td className='purchaseDate'>
            {item.purchaseDate}
        </td>
        <td className='expirationDate'>
            {item.expirationDate}
        </td>
    </tr>;
}

function columnHeaders(): React.JSX.Element {
    return <tr >
        <th scope='col' className='id'>
            ID
        </th>
        <th scope='col' className='ahId'>
            AH ID
        </th>
        <th scope='col' className='name'>
            NAME
        </th>
        <th scope='col' className='purchaseDate'>
            PURCHASE DATE
        </th>
        <th scope='col' className='expirationDate'>
            EXPIRATION DATE
        </th>
    </tr>
}

export default function DatabaseVisualisation(): React.JSX.Element {
    const items: ItemsInStockIndividual[] = exampleData.inventory.itemsInStockIndividual;


    return (
        <section >
            <table>
                <thead>{columnHeaders()}</thead>
                <tbody>{items.map((item) => returnRow(item))}</tbody>
            </table>

        </section>
    )
}
