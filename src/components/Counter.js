import React from 'react'
import { useSelector, useDispatch } from 'react-redux';
import { increment, decrement } from '../features/counter/counterSlice';

const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>
      <h1>Counter: {count}</h1>

      <button onClick={() => dispatch(increment())}> Plus1+ </button>

      <button onClick={() => dispatch(decrement())}> Minus2- </button>

    </div>
  )
}

export default Counter
    