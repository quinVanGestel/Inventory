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

function returnRow(rowIndex: number): string {
    return exampleData.inventory.itemsInStockIndividual[rowIndex].name;
}


export default function DatabaseVisualisation(): React.JSX.Element {
    return (

        <section id="database-visualisation">
            <div className='columns'>
                <div className='column'>
                    <div className='row'>hey :3</div>
                    <div className='row'>hey.!..</div>
                    <div className='row'>{hi()}</div>
                </div>
                <div className='column'>
                    <div className='row'>{exampleDataExample()}</div>
                </div>
            </div>

        </section>
    )
}
