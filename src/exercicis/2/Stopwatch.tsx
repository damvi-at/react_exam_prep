import { useRef, useState, type JSX } from "react";
import type { Lap } from "./types";
import LapItem from "./LapItem";

export default function Stopwatch() {
  const [time, setTime] = useState(0.0);
  const stopwatchIntervalRef = useRef<number>(0); // "0" is falsy!
  const lapNameInputRef = useRef<HTMLInputElement | null>(null);

  const [laps, setLaps] = useState<Lap[]>([]);
  const [lapName, setLapName] = useState("");

  const [showLaps, setShowLaps] = useState(false);

  function handleStartClick() {
    if (stopwatchIntervalRef.current) {
      return;
    }
    stopwatchIntervalRef.current = setInterval(() => {
      setTime((prev: number) => prev + 0.1);
    }, 100);
  }

  function handleStopClick() {
    clearInterval(stopwatchIntervalRef.current);
    stopwatchIntervalRef.current = 0;
  }

  function handleResetClick() {
    setTime(0);
  }

  function handleSaveLap() {
    setLaps((prev) => {
      return [...prev, { name: lapName, time: Number(time.toFixed(1)) }];
    });
    setLapName("");
    lapNameInputRef.current?.focus();
  }

  function renderLaps() {
    const lapElements: JSX.Element[] = [];
    for (let index = 0; index < laps.length; index++) {
      const lap = laps[index];
      lapElements.push(<LapItem lap={lap} key={index} />);
    }
    return lapElements;
  }

  return (
    <>
      <p>Time: {time.toFixed(1)}</p>
      <br></br>
      <button onClick={handleStartClick}>Start</button>
      <button onClick={handleStopClick}>Stop</button>
      <button onClick={handleResetClick}>Reset</button>
      <input
        type="text"
        placeholder="Lap name"
        ref={lapNameInputRef}
        onChange={(e) => setLapName(e.target.value)}
      />
      <button onClick={handleSaveLap}>Save lap</button>
      <br />
      <button
        onClick={() => {
          setShowLaps((prev) => !prev);
        }}
      >
        Toggle show laps
      </button>
      {showLaps && renderLaps()}
    </>
  );
}
