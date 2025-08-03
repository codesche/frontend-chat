import React from "react";
import ChatRoom from "./pages/ChatRoom";

function App() {
  return (
    <main className="min-h-screen bg-gray-100">
      <ChatRoom roomId={1} sender="홍길동" />
    </main>
  );
}

export default App;