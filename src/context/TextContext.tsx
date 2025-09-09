import { createContext, useContext, useState } from 'react';

interface ContextTypes {
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
}
export const TextContext = createContext<ContextTypes | undefined>(undefined);
interface TextProvider {
  children: React.ReactNode;
}
const TextProvider = ({ children }: TextProvider) => {
  const [text, setText] = useState<string>('Hi, How are you?');
  return (
    <TextContext.Provider value={{ text, setText }}>
      {children}
    </TextContext.Provider>
  );
};
export default TextProvider;

export const useText = () => {
  const context = useContext(TextContext);
  if (!context) {
    throw new Error('getting an error');
  }
  return context;
};
