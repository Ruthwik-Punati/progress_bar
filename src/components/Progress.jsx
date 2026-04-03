import { useState } from "react";
import { useEffect } from "react";
import { MIN, MAX } from "../constants";

const Progress = ({ value, onComplete }) => {
  const [percent, setPercent] = useState(value);

  useEffect(() => {
    const percent = Math.min(MAX, Math.max(MIN, value));
    setPercent(percent);
  }, [value]);

  if (value >= MAX) {
    onComplete();
  }
  return (
    <div className="progress">
      <span
        style={{ color: percent > MAX / 2 - 1 ? "white" : "black" }}
      >{`${percent}%`}</span>
      <div
        role="progressbar"
        aria-valuemax={MAX}
        aria-valuemin={MIN}
        aria-valuenow={percent}
        style={{
          // width: `${percent}%`
          transform: `scaleX(${percent / MAX})`,
          transformOrigin: "left",
        }}
      ></div>
    </div>
  );
};

export default Progress;
