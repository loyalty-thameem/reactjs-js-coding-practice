import { useTheme } from './context/ThemeContext.tsx';
function ThemeChange() {
  const { theme, toggleThemeChange } = useTheme();

  const styles = {
    backgroundColor: theme === 'light' ? 'black' : 'white',
    color: theme !== 'light' ? 'black' : 'white',
    height: '100px',
    width: '100px',
  };
  return (
    <div>
      <div style={styles}>
        <h6>Theme Change effect here</h6>
        <button onClick={toggleThemeChange}>
          {theme === 'light' ? 'white' : 'black'}
        </button>
      </div>
    </div>
  );
}

export default ThemeChange;
