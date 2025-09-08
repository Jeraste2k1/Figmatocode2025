import { BrowserRouter, Routes, Route } from "react-router-dom";
import Week1 from "./pages/Week1";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Week1 />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
