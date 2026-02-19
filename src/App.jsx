import Header from "./components/Header"
import Entry from "./components/Entry"
import data from "./data"

export default function App() {
    
    const entryElements = data.map((entry) => {
        return (
            <Entry
                
                key={entry.id}
                //entry = {entry} when we want to pass this, in the header component we need to access it like props.entry.country....
                {...entry}//spread operator to pass all the properties of the entry object as props to the Entry component

            />
        )
    })
    
    return (
        <>
            <Header />
            <main className="container">
                {entryElements}
            </main>
        </>
    )
}

