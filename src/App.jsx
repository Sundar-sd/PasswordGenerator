import { useState } from "react"

function App() {
  const [password, setPassword] = useState("")
  const [length, setLength] = useState(20)
  const [useNumbers, setUseNumbers] = useState(true)
  const [useSymbols, setUseSymbols] = useState(true)

  const generatePassword = () => {
    let chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if (useNumbers) chars += "0123456789"
    if (useSymbols) chars += "!@#$%^&*()_+~|}{[]:;?><,./-="

    let result = ""
    for (let i = 0; i < length; i++) {
      result += chars[Math.floor(Math.random() * chars.length)]
    }
    setPassword(result)
  }

  const copyPassword = () => {
    if (!password) return
    navigator.clipboard.writeText(password)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#020617] to-[#0f172a] flex items-center justify-center p-4">
      
      {/* CARD */}
      <div className="w-full max-w-[380px] bg-[#0b1220] rounded-2xl p-6 shadow-2xl text-white">
        
        {/* TITLE */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <span className="text-2xl">🔐</span>
          <h1 className="text-xl font-semibold text-white">
            Password Generator
          </h1>
        </div>

        {/* PASSWORD FIELD */}
        <div className="bg-[#111827] rounded-lg px-4 py-3 mb-3 border border-slate-700">
          <input
            value={password}
            readOnly
            placeholder="Generated password"
            className="w-full bg-transparent outline-none text-sm tracking-wider text-white"
          />
        </div>

        {/* COPY BUTTON */}
        <button
          onClick={copyPassword}
          className="w-full bg-blue-600 hover:bg-blue-700 rounded-lg py-2 text-sm font-medium mb-5"
        >
          Copy
        </button>

        {/* PASSWORD LENGTH */}
        <div className="flex justify-between text-sm mb-2">
          <span className="text-white">Password Length</span>
          <span className="text-white">{length}</span>
        </div>

        <input
          type="range"
          min="8"
          max="30"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          className="w-full accent-purple-500 mb-5"
        />

        {/* OPTIONS */}
        <div className="flex justify-between text-sm mb-6">
          <label className="flex items-center gap-2 text-white">
            <input
              type="checkbox"
              checked={useNumbers}
              onChange={() => setUseNumbers(!useNumbers)}
              className="accent-purple-500"
            />
            Numbers
          </label>

          <label className="flex items-center gap-2 text-white">
            <input
              type="checkbox"
              checked={useSymbols}
              onChange={() => setUseSymbols(!useSymbols)}
              className="accent-purple-500"
            />
            Characters
          </label>
        </div>

        {/* GENERATE BUTTON */}
        <button
          onClick={generatePassword}
          className="w-full bg-emerald-600 hover:bg-emerald-700 rounded-lg py-2.5 font-semibold text-sm"
        >
          Generate Password
        </button>

      </div>
    </div>
  )
}

export default App
