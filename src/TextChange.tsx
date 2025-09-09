import { useText } from './context/TextContext.tsx';
const TextChange = () => {
  const { text, setText } = useText();
  return (
    <div>
      <h5>Text Context here</h5>
      <p>{text}</p>
      <input
        onChange={(e) => setText(e.target.value)}
        placeholder="Text Update"
      />
    </div>
  );
};

export default TextChange;
