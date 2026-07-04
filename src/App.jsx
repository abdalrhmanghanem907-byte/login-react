import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
 const[open,setOpen]=useState(false);
 const[theme,setTHeme]=useState("light")

  return (
    <div className={`${theme} h-screen bg-slate-800 text-white flex flex-col dark:bg-white dark:text-black `}>
      <div className='flex items-center justify-between p-3 '>
       {/* logo */}
        <div className='text-3xl font-semibold'><h1>logo</h1></div>
     
     
           
            
         { open&&(<div className='flex flex-col gap-3 sm:hidden '>
         {/* navbar-mobile  */}
        <div className=''><span>Home</span></div>
        <div className=''><span>About</span></div>
        <div className=''><span>contact</span></div>
        <button  onClick={()=> setTHeme(theme==="light"? "dark" : "light")}>{theme==="light"? "🌙":"☀"}</button>
      </div> )}
        <button className='sm:hidden ' onClick={()=> setOpen(!open)}> &#9776; </button>
        
       {/* navbar -desktop  */}
      <div className='hidden sm:flex items-center justify-center gap-3 '>
       
        <div className=''><span>Home</span></div>
        <div className=''><span>About</span></div>
        <div className=''><span>contact</span></div>
         <button  onClick={()=> setTHeme(theme==="light"? "dark" : "light")}>{theme==="light"? "🌙":"☀"}</button>
      </div>
       
        
     
      </div>
      {/* card-login */}
      <div className='flex flex-col items-center justify-center m-4 text-black '>
        <h1 className='text-white text-xl font-semibold dark:text-black'> login</h1>
        <div className='bg-slate-300 m-3 p-2 rounded'><input type="email" placeholder='Enter gmail....' className='outline-none' /></div>
        <div className='bg-slate-300 m-3 p-2 rounded'><input type="password" placeholder='Enter password....' className='outline-none' /></div>
        <div className='bg-slate-300 px-5 py-2 rounded-xl mt-4 hover:bg-slate-100'><button>start</button></div>
      </div>
    </div>
  )
}

export default App
