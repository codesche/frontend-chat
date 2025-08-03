import { useEffect, useRef } from "react";
import SockJS from "sockjs-client";
import { Stomp } from "@stomp/stompjs";
import { WS_BASE_URL } from "../config";

export const useChatSocket = (roomId, onMessage) => {
  const stompClientRef = useRef(null);

  useEffect(() => {
    const socket = new SockJS(WS_BASE_URL);
    const client = Stomp.over(socket);

    client.connect(
      {},
      () => {
        console.log("✅ WebSocket 연결 성공");
        client.subscribe(`/sub/chat/room/${roomId}`, (msg) => {
          const data = JSON.parse(msg.body);
          onMessage(data);
        });
        stompClientRef.current = client;
      },
      (err) => {
        console.error("❌ WebSocket 연결 실패", err);
      }
    );

    return () => {
      if (stompClientRef.current) {
        stompClientRef.current.disconnect(() => {
          console.log("👋 연결 해제");
        });
      }
    };
  }, [roomId, onMessage]);

  const sendMessage = (payload) => {
    if (stompClientRef.current) {
      stompClientRef.current.send("/pub/chat/message", {}, JSON.stringify(payload));
    }
  };

  return { sendMessage };
};