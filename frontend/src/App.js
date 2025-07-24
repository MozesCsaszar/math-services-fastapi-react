import './App.css';
import { useState } from 'react';
import Fibonacci from './components/Fibonacci';
import Exponential from './components/Exponential';
import Factorial from './components/Factorial';

function App() {
  const [result, setResult] = useState(null);
  const [operation, setOperation] = useState('');

  return (
    <div className="App">
      <header className="App-header">
        <h2>Math Operations</h2>
        <div style={{ margin: '20px 0', padding: '10px', border: '2px solid #61dafb', borderRadius: '8px', background: '#222', color: '#61dafb', minHeight: '40px' }}>
          <strong>Result:</strong> {result !== null ? result : '—'}
          {operation && <span style={{ marginLeft: 20, color: '#fff' }}><strong>Last Operation:</strong> {operation}</span>}
        </div>
        <Fibonacci setResult={setResult} setOperation={setOperation} />
        <Exponential setResult={setResult} setOperation={setOperation} />
        <Factorial setResult={setResult} setOperation={setOperation} />
      </header>
    </div>
  );
}

export default App;
