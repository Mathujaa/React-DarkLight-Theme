function Toggle({ onToggle, isDark }) {
  return (
    <div className="toggle">
      <button onClick={onToggle}>
        Switch to {isDark ? 'Light' : 'Dark'} Mode
      </button>
      <p>Current mode: {isDark ? 'Dark' : 'Light'}</p>
    </div>
  );
}

export default Toggle;
