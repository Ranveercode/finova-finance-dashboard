import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import Markets from "./pages/Markets";
import Portfolio from "./pages/Portfolio";
import Settings from "./pages/Settings";

import {
  Routes,
  Route,
} from "react-router-dom";

function App() {
  return (
    <div className="flex bg-black min-h-screen">

      <Sidebar />

      <div className="flex-1 ml-64">
        <Routes>

          <Route
            path="/"
            element={<Dashboard />}
          />

          <Route
            path="/markets"
            element={<Markets />}
          />

          <Route
            path="/portfolio"
            element={<Portfolio />}
          />

          <Route
            path="/settings"
            element={<Settings />}
          />

        </Routes>
      </div>

    </div>
  );
}

export default App;
