import type { FC } from 'react';

import { useIncrement, useDecrement } from '../store/use-counter-store';

const ButtonsContainer: FC = () => {
  // const increment = useCounterStore((state) => state.increment);
  // const decrement = useCounterStore((state) => state.decrement);

  return (
    <div className="card">
      <button onClick={useIncrement()}>Увеличить число</button>
      <button onClick={useDecrement()}>Уменьшить число</button>
    </div>
  );
};

export default ButtonsContainer;
