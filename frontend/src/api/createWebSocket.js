function createWebSocket(
  url,
  {
    onMessage,
    onOpen,
    onClose,
    onError,
    reconnectDelay = 1000,
    maxRetries = Infinity,
    dontReconnect = false,
  } = {}
) {
  let socket = null;
  let retryCount = 0;

  function connect() {
    if (dontReconnect) return;

    socket = new WebSocket(url);

    socket.onopen = (event) => {
      retryCount = 0;
      if (dontReconnect) {
        socket.close();
        return;
      }
      onOpen?.(event);
    };

    socket.onmessage = (event) => {
      if (!dontReconnect) onMessage?.(event);
    };

    socket.onerror = (event) => {
      onError?.(event);
    };

    socket.onclose = (event) => {
      onClose?.(event);
      if (!dontReconnect && retryCount < maxRetries) {
        retryCount++;
        // Use exponential backoff for reconnection
        reconnectDelay = Math.min(30000, Math.ceil(reconnectDelay * 1.2));
        console.warn(
          `WebSocket closed. Attempting to reconnect in ${reconnectDelay}ms...`
        );
        setTimeout(connect, reconnectDelay);
      }
    };
  }

  connect();

  return {
    socket: socket,
    close: () => {
      dontReconnect = true;
      socket?.close();
    },
  };
}
export default createWebSocket;
