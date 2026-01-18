import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { Button } from '@/components/ui/button'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className="flex justify-center space-x-4">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="h-24 p-4 transition-all hover:drop-shadow-lg" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="h-24 p-4 transition-all hover:drop-shadow-lg animate-spin" alt="React logo" />
        </a>
      </div>
      <h1 className="text-4xl font-bold text-center my-8">Vite + React</h1>
      <div className="card bg-gray-800 p-8 rounded-lg shadow-lg max-w-md mx-auto">
        <Button onClick={() => setCount((count) => count + 1)} className="w-full">
          count is {count}
        </Button>
        <p className="mt-4 text-gray-300">
          Edit <code className="bg-gray-700 px-1 rounded">src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs text-gray-500 mt-8">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
