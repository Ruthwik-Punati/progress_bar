import { useState } from "react";
import Progress from "./components/Progress";
import "./styles.css";
import { useEffect } from "react";

export default function App() {
  const [value, setValue] = useState(0);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    setInterval(() => {
      setValue((value) => value + 1);
    }, 100);
  }, []);

  return (
    <div className="app">
      <span>Progress Bar</span>

      <Progress
        value={value}
        onComplete={() => {
          setSuccess(true);
        }}
      />
      <span>{success ? "Complete!" : "Loading..."}</span>
    </div>
  );
}
