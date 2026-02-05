import React, { useState, useEffect } from "react";

function FocusTimer() {
  const [minutesInput, setMinutesInput] = useState("");
  const [timeLeft, setTimeLeft] = useState(0); 
  const [isRunning, setIsRunning] = useState(false);

  const formatTime = (totalSeconds) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    const mm = String(minutes).padStart(2, "0");
    const ss = String(seconds).padStart(2, "0");

    return `${mm}:${ss}`;
  };

  useEffect(() => {
    if (!isRunning) return; 

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setIsRunning(false);
          alert("Hết giờ làm việc rồi!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => {
    if (!minutesInput || minutesInput <= 0) return;

    const totalSeconds = Number(minutesInput) * 60;
    setTimeLeft(totalSeconds);
    setIsRunning(true);
  };

  const handleStop = () => {
    setIsRunning(false);
  };

  const isDanger = timeLeft <= 10 && timeLeft > 0;

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Focus Timer</h2>

      <input
        type="number"
        placeholder="Nhập số phút"
        value={minutesInput}
        onChange={(e) => setMinutesInput(e.target.value)}
      />

      <div
        style={{
          fontSize: "48px",
          margin: "20px",
          color: isDanger ? "red" : "black",
        }}
      >
        {formatTime(timeLeft)}
      </div>

      <button onClick={handleStart} disabled={isRunning}>
        Bắt đầu
      </button>

      <button onClick={handleStop} style={{ marginLeft: "10px" }}>
        Dừng lại
      </button>
    </div>
  );
}

export default FocusTimer;
