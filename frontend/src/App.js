import "./App.css";

import HistoryList from "./components/HistoryList";
import MainLayout from "./components/MainLayout";
import OperationsPanel from "./components/OperationsPanel";
import { useEffect, useState } from "react";

function App() {
  const [ws, setWs] = useState(null);

  useEffect(() => {
    // set up websocket connection
    const socket = new WebSocket("ws://localhost:8000/ws/history/updates");

    setWs(socket);

    return () => socket.close(); // Cleanup on unmount
  }, []);

  // set up document
  useEffect(() => {
    document.title = "Math Operations";
  }, []);

  return (
    <div className="App">
      <MainLayout
        HeaderComp={() => (
          <header className="App-header">
            <h2>Math Operations</h2>
          </header>
        )}
        LeftPanelComp={() => OperationsPanel({ ws })}
        RightPanelComp={() => HistoryList({ ws })}
        FooterComp={() => <></>}
      ></MainLayout>
    </div>
  );
}

export default App;
