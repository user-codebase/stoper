import { useState, useEffect } from 'react';
import FormattedTime from './components/FormattedTime/FormattedTime';
import Button from './components/Button/Button';

const App = () => {
  const [time, setTime] = useState(0);
  const [timer, setTimer] = useState(null);

  const start = () => {
    if (timer) return;

    const newTimer = setInterval(() => {
      setTime(prevTime => prevTime + 10);
    }, 10);

    setTimer(newTimer);
  };

  const stop = () => {
    if (timer) {
      clearInterval(timer);
      setTimer(null);
    }
  };

  const reset = () => {
    stop();
    setTime(0);
  };

  useEffect(() => {
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [timer]);

  return (
    <div>
      <FormattedTime time={time} />

      <div>
        <Button onClick={start}>Start</Button>
        <Button onClick={stop}>Stop</Button>
        <Button onClick={reset}>Reset</Button>
      </div>
    </div>
  );
};

export default App;

