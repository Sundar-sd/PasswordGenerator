import { useState } from "react"

const purple = "#c4b5fd" // light purple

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
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #020617, #0f172a)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      {/* CARD */}
      <div
        style={{
          width: "100%",
          maxWidth: "380px",
          background: "#ffffff",
          borderRadius: "16px",
          padding: "24px",
          boxShadow: "0 20px 40px rgba(0,0,0,0.25)",
        }}
      >
        {/* TITLE */}
        <div style={{ textAlign: "center", marginBottom: "24px" }}>
          <div style={{ fontSize: "24px" }}>🔐</div>
          <h1 style={{ color: purple, fontSize: "20px", fontWeight: 600 }}>
            Password Generator
          </h1>
        </div>

        {/* PASSWORD */}
        <input
          value={password}
          readOnly
          placeholder="Generated password"
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            border: "1px solid #ccc",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        />

        {/* COPY */}
        <button
          onClick={copyPassword}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "20px",
            background: "#2563eb",
            color: "#fff",
            borderRadius: "8px",
            border: "none",
            cursor: "pointer",
          }}
        >
          Copy
        </button>

        {/* LENGTH */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: purple,
            fontSize: "14px",
            marginBottom: "6px",
          }}
        >
          <span>Password Length</span>
          <span>{length}</span>
        </div>

        <input
          type="range"
          min="8"
          max="30"
          value={length}
          onChange={(e) => setLength(Number(e.target.value))}
          style={{ width: "100%", marginBottom: "20px" }}
        />

        {/* OPTIONS */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            color: purple,
            fontSize: "14px",
            marginBottom: "20px",
          }}
        >
          <label>
            <input
              type="checkbox"
              checked={useNumbers}
              onChange={() => setUseNumbers(!useNumbers)}
            />{" "}
            Numbers
          </label>

          <label>
            <input
              type="checkbox"
              checked={useSymbols}
              onChange={() => setUseSymbols(!useSymbols)}
            />{" "}
            Characters
          </label>
        </div>

        {/* GENERATE */}
        <button
          onClick={generatePassword}
          style={{
            width: "100%",
            padding: "12px",
            background: "#059669",
            color: "#fff",
            borderRadius: "8px",
            border: "none",
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          Generate Password
        </button>
      </div>
    </div>
  )
}

export default App
