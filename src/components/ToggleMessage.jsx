import { useState } from "react";

function ToggleMessage() {

  const [showMessage, setShowMessage] = useState(false);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>

      <h1>React Toggle Message Example</h1>

      <button onClick={() => setShowMessage(!showMessage)}>
        {showMessage ? "Hide Message" : "Show Message"}
      </button>

      {showMessage && <h2>Welcome to React</h2>}

    </div>
  );
}

export default ToggleMessage;