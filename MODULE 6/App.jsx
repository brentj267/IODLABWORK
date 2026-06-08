import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PropsDisplayer from './components/PropsDisplayer'
import City from './components/City'
import Pet from './components/pet'
import Greeting from './components/Greeting'
// const divStyle = { background: 'lightblue', padding: '1em', fontWeight: 'bold' };





// function Welcome(props) { // custom Welcome component
// return (
// <div className="componentBox">  
// {/* if the 'name' prop exists, render it on the screen */}
// <h3>Welcome {props.name}!</h3>
// {/* if this component has children, render them here */}
// {/* {props.children} */}
// </div>
// )
// }


// Add this in App.jsx ABOVE the App component
// function ExampleComponent() {
// return (
// <div className="ExampleComponent componentBox">
// <h1>My Example Component</h1>
// <p>My first React component!</p>
// </div>
// )
// }


function App() {
  // const [count, setCount] = useState(5)
//v1
  //  const spiderman = { name: 'Spiderman', alterEgo: 'Peter Parker', catchPhrase: 'With great power comes great responsibility' };
// const spideyJSX = (<div>
// <h3>{spiderman.name}</h3>
// <blockquote>{spiderman.catchPhrase}</blockquote><cite>{spiderman.alterEgo}</cite>
// </div>);
//v2

// single parent <div> element
// const spideyJSX = (<div>
// <h3>{spiderman.name}</h3>

// <blockquote>{spiderman.catchPhrase}</blockquote>
// <cite>{spiderman.alterEgo}</cite>
// </div>);

// single parent fragment element
// const spideyJSXFragment = (<>
// <h3>{spiderman.name}</h3>

// <blockquote>{spiderman.catchPhrase}</blockquote>
// <cite>{spiderman.alterEgo}</cite>
// </>);

// render each of these examples and check thedifference in the HTML in your browser.




  return (
    <>

{/* state and country are not specified, will use defaults */}
{/* <City name="Sydney" /> */}
{/* country is not specified, will use default */}
{/* <City name="Melbourne" state="VIC" /> */}
{/* all values are specified, won't use defaults */}
{/* <City name="Chicago" state="Illinois" country="USA" /> */}


{/* Everything in between <City> and </City> is passed as props.children
*/}
{/* <City name="Newcastle"/> */}
{/* <div>Newcastle is a harbour city in the Australian state of New South
Wales.</div>
<div><strong>Population:</strong> 322,278 (2016)</div>
</City> */}
{/* 
<Pet name= 'buddy' type = 'big dog'/> */}

<Greeting name = 'Brent' />

{/* <PropsDisplayer/> */}

{/* Renders the component with a single prop 'myProp' */}
{/* <PropsDisplayer myProp="first prop"/> */}


{/* Renders the component with multiple props - add your own! */}
{/* <PropsDisplayer prop1="first" prop2="second" prop3={3}/> */}

{/* String prop value uses quotes, numeric prop value uses curly braces
// */}
{/* // <PropsDisplayer name="Harry Styles" age={29}/> */}

{/* Array prop value - uses curly braces
<PropsDisplayer pets={["cat", "dog", "goldfish"]}/> */}

{/* Variable prop values - uses curly braces */}
{/* <PropsDisplayer reactLogo={reactLogo} buttonCount={count}/> */}


{/* Our PropsDisplayer component won’t handle stringifying other
components */}
{/* <PropsDisplayer component={<ExampleComponent />}/> - fails for this
example but the concept is still valid */}
    
     {/* Renders the Welcome component with a name
prop and a child (nested) element */}
{/* <Welcome name="students">
<p>Children of Welcome</p>
</Welcome>

    <ExampleComponent/>

    {spideyJSX}
    {spideyJSXFragment}


<div style={divStyle}>This is a styled div.</div> style object as a variable - neater and re-usable */}

      {/* <div> 
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <h3 style={{color: 'blue', textTransform: 'uppercase'}}>Welcome!</h3> style object directly in JSX */}
      {/* <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}
    </>
  )
}

export default App
