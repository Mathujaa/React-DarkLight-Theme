import { useState } from 'react';
import Toggle from './Toggle';
import './App.css';

function App() {
  const [isDark, setIsDark] = useState(false);

  const toggleTheme = () => setIsDark(!isDark);

  return (
    <div className={isDark ? 'dark' : 'light'}>
      <div className="container">
        <Toggle onToggle={toggleTheme} isDark={isDark} />
        <h1>{isDark ? 'Dark Mode 🌙' : 'Light Mode ☀️'}</h1>
        <p>This is a {isDark ? 'dark' : 'light'} themed page!</p>
      </div>
    </div>
  );
}

export default App;
