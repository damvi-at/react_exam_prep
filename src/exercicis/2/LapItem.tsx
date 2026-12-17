import type { Lap } from "./types";

type LapListProps = { lap: Lap };

export default function LapItem(props: LapListProps) {
  return (
    <div>
      <p>Lap Name: {props.lap.name}</p>
      <p>Lap Time: {props.lap.time}</p>
    </div>
  );
}
