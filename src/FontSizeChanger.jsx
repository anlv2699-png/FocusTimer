import { useState } from "react";

function FontSizeChanger() {
  const [fontSize, setFontSize] = useState(16);

  const increase = () => {
    setFontSize(fontSize + 2);
  };

  const decrease = () => {
    if (fontSize > 8) {   // tránh chữ nhỏ quá
      setFontSize(fontSize - 2);
    }
  };

  const reset = () => {
    setFontSize(16);
  };

  return (
    <div>
      <h2>Cỡ chữ hiện tại: {fontSize}px</h2>

      <p style={{ fontSize: fontSize + "px" }}>
        Chào mừng bạn đến với React!
      </p>

      <div style={{ marginTop: "20px" }}>
        <button onClick={increase}>Zoom In +</button>
        <button onClick={decrease} style={{ margin: "0 10px" }}>
          Zoom Out -
        </button>
        <button onClick={reset}>Reset</button>
      </div>
    </div>
  );
}

export default FontSizeChanger;
