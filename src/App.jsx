import { useState } from 'react'
import './App.css'
import CryptoJS from 'crypto-js'

function App() {
  const [textoPlano, setTextoPlano] = useState("")
  const [textoCifrado, setTextoCifrado] = useState("")
  const [resultadoDescifrado, setResultadoDescifrado] = useState("")
  const [llave, setLlave] = useState("12345678")

  const cifrar = () => {
    if (!llave) return alert("Ingresa una llave")
    const cifrado = CryptoJS.AES.encrypt(textoPlano, llave).toString()
    setTextoCifrado(cifrado)
  }

  const descifrar = () => {
    if (!llave) return alert("Ingresa una llave")
    try {
      const bytes = CryptoJS.AES.decrypt(textoCifrado, llave)
      const texto = bytes.toString(CryptoJS.enc.Utf8)
      setResultadoDescifrado(texto || "Llave incorrecta o texto inválido")
    } catch (error) {
      setResultadoDescifrado("Error al descifrar")
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1> style={styles.title}Cifrado & Descifrado</h1>

        {/* LLAVE */}
        <div style={styles.section}>
          <h3>Llave</h3>
          <input
            type="text"
            placeholder="Ingresa la llave..."
            value={llave}
            onChange={(e) => setLlave(e.target.value)}
            style={styles.input}
          />
        </div>

        {/* CIFRAR */}
        <div style={styles.section}>
          <h3>Cifrar</h3>
          <input
            type="text"
            placeholder="Escribe algo..."
            value={textoPlano}
            onChange={(e) => setTextoPlano(e.target.value)}
            style={styles.input}
          />
          <button onClick={cifrar} style={styles.button}>
            Cifrar
          </button>

          <div style={styles.box}>
            {textoCifrado || "Aquí aparecerá el texto cifrado"}
          </div>
        </div>

        {/* DESCIFRAR */}
        <div style={styles.section}>
          <h3>Descifrar</h3>
          <input
            type="text"
            placeholder="Pega aquí el texto cifrado..."
            value={textoCifrado}
            onChange={(e) => setTextoCifrado(e.target.value)}
            style={styles.input}
          />
          <button onClick={descifrar} style={styles.button1}>
            Descifrar
          </button>

          <div style={styles.box}>
            {resultadoDescifrado || "Aquí aparecerá el texto descifrado"}
          </div>
        </div>
      </div>
    </div>
  )
}

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial"
  },
  card: {
    padding: "30px",
    borderRadius: "10px",
    width: "400px",
    border: "1px solid #ddd"
  },
  title: {
    textAlign: "center",
    marginBottom: "20px"
  },
  section: {
    marginBottom: "25px"
  },
  input: {
    width: "100%",
    padding: "10px",
    borderRadius: "6px",
    border: "1px solid #ccc",
    marginBottom: "10px"
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#FC8EAC",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "10px"
  },
  button1: {
    width: "100%",
    padding: "10px",
    background: "#4682B4",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginBottom: "10px"
  },
  box: {
    background: "#f9f9f9",
    padding: "12px",
    borderRadius: "6px",
    minHeight: "40px",
    wordBreak: "break-all"
  }
}

export default App