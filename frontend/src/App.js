import createWebSocket from "./api/createWebSocket";
import "./App.css";

import HistoryList from "./components/HistoryList";
import MainLayout from "./components/MainLayout";
import OperationsPanel from "./components/OperationsPanel";
import { useEffect, useState, useRef } from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [ws, setWs] = useState(null);
  const dontReconnect = useRef(false);

  useEffect(() => {
    // set up websocket connection
    const { socket, close } = createWebSocket(
      "ws://localhost:8000/ws/history/updates",
      { dontReconnect: dontReconnect.current }
    );

    setWs(socket);

    return close; // Cleanup on unmount
  }, []);

  // set up document
  useEffect(() => {
    document.title = "Math Operations";
  }, []);

  return (
    <>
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

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        closeOnClick
        pauseOnHover
        draggable
        pauseOnFocusLoss
      />
    </>
  );
}

export default App;
