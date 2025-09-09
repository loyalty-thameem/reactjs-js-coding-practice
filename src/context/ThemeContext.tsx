import { createContext, useContext, useState } from 'react';

type theme = 'light' | 'dark';

interface ContextTypes {
  theme: theme;
  toggleThemeChange: () => void;
}
export const ThemeContext = createContext<ContextTypes | undefined>(undefined);
type ThemeProviderTypes = {
  children: React.ReactNode;
};
const ThemeProvider = ({ children }: ThemeProviderTypes) => {
  const [theme, setTheme] = useState<theme>('light');
  const toggleThemeChange = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };
  return (
    <ThemeContext.Provider value={{ theme, toggleThemeChange }}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('getting an error');
  }
  return context;
};
