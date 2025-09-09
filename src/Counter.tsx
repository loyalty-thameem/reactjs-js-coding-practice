import { useSelector, useDispatch } from 'react-redux';
import type { RootState } from './app/store';
import { decrement, increment, reset } from './app/features/counterSlice';
function Counter() {
  const value = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div>
      <h5>{value}</h5>
      <button onClick={() => dispatch(increment())}>Increment</button>
      <button onClick={() => dispatch(decrement())}>Decrement</button>
      <button onClick={() => dispatch(reset())}>Reset</button>
    </div>
  );
}

export default Counter;
