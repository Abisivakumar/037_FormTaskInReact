import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [input,setInput] = useState("")
  const [age,setAge]=useState("")
  const [email,setEmail]=useState("")
  const [phone,setPhone]=useState("")
  const [details,setDetails]=useState(false)


  return (
    <>
    

    <label htmlFor="">Enter your Name</label>
    <input type="text" onChange={(eve)=>setInput(eve.target.value)}/> <br /><br />

    <label htmlFor="">Age</label>
    <input type="number" onChange={(eve)=>setAge(eve.target.value)} /> <br /><br />

    <label htmlFor="">Email</label>
    <input type="text" onChange={(eve)=>setEmail(eve.target.value)} /> <br /><br />

    <label htmlFor="">Phone Number</label>
    <input type="tel" onChange={(eve)=>setPhone(eve.target.value)} /> <br /><br />

    <button onClick={()=>setDetails(true)}>Submit</button>
    <h1>{(details)? input : ""}</h1>
    <h1>{(details)?age : ""}</h1>
    <h1>{(details)?email : ""}</h1>
    <h1>{(details)?phone : ""}</h1>
    </>
  )
}

export default App
