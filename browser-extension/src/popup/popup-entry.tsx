import { StrictMode } from "react";
import ReactDOM from "react-dom/client";
import { Popup } from "./popup";

const rootElement = document.getElementById("root");
if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <Popup />
    </StrictMode>,
  );
}
