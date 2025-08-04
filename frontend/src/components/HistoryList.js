import React, { useCallback, useEffect, useState } from "react";
import { formatNumber } from "../helpers/numeric_display";
import { formatIsoDate } from "../helpers/date_display";
import "./HistoryList.css";
import { fetchWithErrorHandling } from "../api/fetchWithErrorHandling";

function HistoryList({ ws }) {
  const [history, setHistory] = useState([]);
  const [page, setPage] = useState(1);
  const [pageSize] = useState(20);
  const [loading, setLoading] = useState(false);
  const [totalCount, setTotalCount] = useState(1);
  const [maxPage, setMaxPage] = useState(1);
  const buttonMargin = 10;
  // websocket stuff
  const [nrUpdates, setNrUpdates] = useState(0);

  // fetch the current page of history
  const getPage = useCallback(() => {
    setLoading(true);
    fetchWithErrorHandling(
      `http://127.0.0.1:8000/api/v1/history?page=${page}&page_size=${pageSize}`
    ).then(
      (data) => {
        setHistory(data.history || []);
        setTotalCount(data.total_count || 1);
        setMaxPage(Math.ceil(data.total_count / pageSize) || 1);
        setLoading(false);
        setNrUpdates(0);
      },
      (error) => {
        setLoading(false);
      }
    );
  }, [page, pageSize]);

  // // Handle WebSocket connection and updates
  useEffect(() => {
    if (ws == null) return;

    ws.onmessage = (event) => {
      setNrUpdates((prev) => prev + 1);
    };
  }, [ws]);

  // get history when page changes
  useEffect(() => {
    getPage();
  }, [page, pageSize, getPage]);

  // update document title based on new updates
  useEffect(() => {
    if (nrUpdates > 0) {
      document.title = `(${nrUpdates}) Math Operations`;
    } else {
      document.title = "Math Operations";
    }
  }, [nrUpdates]);

  const displayReload =
    (page === 1 && history.length === 0) || loading || nrUpdates !== 0;

  return (
    <div className="history-tab" style={{ flex: 1 }}>
      {/* History list header */}
      <h3
        style={{
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          minHeight: "25px",
        }}
      >
        <div
          style={{
            color: "#ff4500",
            flex: 1,
            textAlign: "center",
            fontWeight: "bold",
          }}
        >
          API Access History
        </div>
        <button
          className="loading-button"
          disabled={loading}
          onClick={() => {
            setPage(1);
            getPage();
          }}
          style={{
            position: "absolute",
            right: "15px",
            top: "50%",
            transform: "translateY(-50%)",
            marginRight: 0,
            marginLeft: "auto",
            display: !displayReload ? "none" : "block",
          }}
        >
          {loading ? (
            <span className="spinner"></span>
          ) : (
            <div>
              {/* when fetch was unsucessfull */}
              {page === 1 && history.length === 0 ? (
                "Reload"
              ) : // when there is one update
              nrUpdates === 1 ? (
                <>
                  There is <b>1</b> update...
                </>
              ) : (
                // when there are multiple updates
                <>
                  There are <b>{nrUpdates}</b> updates...{" "}
                </>
              )}
            </div>
          )}
        </button>
      </h3>

      {/* History list content */}
      <div className="history-table">
        {/* Table header */}
        <div className="history-item history-header">
          <div style={{ width: "27%" }}>Time</div>
          <div style={{ width: "18%" }}>Endpoint</div>
          <div style={{ flex: 1 }}>Params</div>
          <div style={{ width: "20%" }}>Response</div>
        </div>
        {/* Table content */}
        <div className="history-list">
          <>
            {history.map((item, idx) => (
              <div
                className="history-item"
                style={{
                  display: "flex",
                  width: "100%",
                }}
                key={item.id || idx}
              >
                <div style={{ width: "27%" }}>
                  {formatIsoDate(item.timestamp)}
                </div>
                <div style={{ width: "18%" }}>{item.endpoint}</div>
                <div style={{ flex: 1 }}>
                  <pre>{item.request_params.replaceAll("&", "\n")}</pre>
                </div>
                <div style={{ width: "20%" }}>
                  {formatNumber(
                    JSON.parse(item.response.replaceAll("'", '"'))["result"]
                  )}
                </div>
              </div>
            ))}
          </>
        </div>
      </div>
      {/* Navigation bar */}
      <div style={{ marginTop: 10, marginBottom: 20 }}>
        {/* Entry number display */}
        <div style={{ marginBottom: 10 }}>
          <span
            style={{ display: "inline-block", width: "80%", color: "#ff9800" }}
          >
            Showing entries <b>{pageSize * (page - 1) + 1}</b> -{" "}
            <b>{Math.min(pageSize * page, totalCount)}</b> of{" "}
            <b>{totalCount}</b> entries
          </span>
        </div>
        {/* Page navigation buttons */}
        <div>
          <button
            onClick={() => setPage(1)}
            disabled={page === 1}
            style={{ marginRight: buttonMargin }}
          >
            First
          </button>
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
            style={{ marginRight: buttonMargin }}
          >
            Prev
          </button>
          <span
            style={{ display: "inline-block", width: "20%", color: "#ff9800" }}
          >
            Page <b>{page}</b>/<b>{Math.ceil(maxPage)}</b>
          </span>
          <button
            onClick={() => setPage((p) => p + 1)}
            disabled={page === maxPage}
            style={{ marginLeft: buttonMargin }}
          >
            Next
          </button>
          <button
            onClick={() => setPage(maxPage)}
            disabled={page === maxPage}
            style={{ marginLeft: buttonMargin }}
          >
            Last
          </button>
        </div>
      </div>
    </div>
  );
}

export default HistoryList;
