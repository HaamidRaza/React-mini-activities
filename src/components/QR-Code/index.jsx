import React, { use, useState } from "react";
import QRCode from "react-qr-code";
import './style.css'

const QrCodeGenerate = () => {
  const [qrCode, setQrCode] = useState("");
  const [input, setInput] = useState("");

  const handaleClick = () => {
    setQrCode(input);
    setInput("");
  };

  return (
    <div className="qr-container">
      <h1>Generate QR Code</h1>
      <div>
        <input
          onChange={(e) => setInput(e.target.value)}
          type="text"
          value={input}
          name="generate"
          id=""
          placeholder="Enter Value"
        />
        <button
          disabled={input && input.trim() !== "" ? false : true}
          onClick={handaleClick}
          className="qr-button"
        >
          Generate
        </button>
      </div>
      <div>
        <QRCode id="qr-code-value" value={qrCode} size={500} bgColor="white" />
      </div>
    </div>
  );
};

export default QrCodeGenerate;
