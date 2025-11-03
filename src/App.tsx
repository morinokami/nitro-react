import { useState } from "react";
import reactLogo from "./assets/react.svg";
import nitroLogo from "/nitro.svg";
import "./App.css";

function App() {
  const [message, setMessage] = useState("Click me to call /api/hello");

  return (
    <>
      <div>
        <a href="https://nitro.build" target="_blank">
          <img src={nitroLogo} className="logo" alt="Nitro logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Nitro + React</h1>
      <div className="card">
        <button
          onClick={async () => {
            const response = await fetch("/api/hello");
            setMessage(await response.text());
          }}
        >
          {message}
        </button>
      </div>
      <p className="read-the-docs">
        Click on the Nitro and React logos to learn more
      </p>
    </>
  );
}

export default App;
