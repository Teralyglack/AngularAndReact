import { useState } from 'react'

function App() {
  const [message, setMessage] = useState('React работает!')

  return (
    <div style={{ padding: '40px', fontFamily: 'Arial' }}>
      <h1>HybridApp — React</h1>

      <p>{message}</p>

      <button onClick={() => setMessage('React успешно подключён!')}>
        Проверить React
      </button>
    </div>
  )
}

export default App