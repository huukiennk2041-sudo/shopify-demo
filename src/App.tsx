import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Frame } from "@shopify/polaris";
import BadgePage from "./pages/BadgePage";

export default function App() {
  return (
    <BrowserRouter>
      <Frame>
        <Routes>
          <Route path="/" element={<BadgePage />} />
        </Routes>
      </Frame>
    </BrowserRouter>
  );
}
