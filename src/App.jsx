import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {

const [count,setCount]=useState(0)

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-[350px] text-center">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-6">
          Counter App
        </h1>

        <div className="text-6xl font-bold text-blue-600 mb-8">
         {count}
        </div>

        <div className="flex justify-center gap-4" >
          <button className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold"
           onClick={() => setCount(count <= 0 ? 0 : count - 1)}>
            −
          </ button>

          <button className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-3 rounded-lg font-semibold" onClick={()=> setCount(0)} >
            Reset
          </button>

          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold" onClick={() => setCount(count + 1)}>
            +
          </button>
        </div>

      </div>
    </div>
  );
}

export default App;
