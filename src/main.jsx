import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

import { useState } from "react";

export default function Ap() {
  const [data, setData] = useState(null);

  const fetchData = async () => {
    const res = await fetch("http://localhost:3000/api/seals");
    const json = await res.json();
    setData(json);
  };

  return (
    <div>
      <button onClick={fetchData}>Load Products</button>

      {data && <pre>{JSON.stringify(data, null, 2)}</pre>}
    </div>
  );
}
