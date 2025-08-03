import React, { useEffect, useState, useRef } from "react";
import MessageItem from "../components/MessageItem";
import { fetchMessages } from "../api/chatApi";
import { useChatSocket } from "../hooks/useChatSocket";

const ChatRoom = ({ roomId = 1, sender = "홍길동" }) => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState("");
    const chatEndRef = useRef(null);

    const onMessage = (msg) => {
        setMessages((prev) => {
            const exists = prev.some((m) => m.id === msg.id);
            if (exists) return prev;
            return [...prev, msg];
        });
    };
    
    const { sendMessage } = useChatSocket(roomId, onMessage);

    useEffect(() => {
        fetchMessages(roomId).then((data) => setMessages(data));
    }, [roomId]);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages]);

    const handleSend = () => {
        if (input.trim()) {
            sendMessage({ roomId, sender, message: input });
            setInput("");
        }
    };

    return (
        <div className="max-w-2xl mx-auto p-4 mt-6 border rounded shadow bg-white">
            <h2 className="text-xl font-bold mb-4">채팅방 #{roomId}</h2>
            <div className="h-96 overflow-y-auto border p-3 mb-4 rounded">
                {messages.map((msg, idx) => (
                    <MessageItem key={idx} sender={msg.sender} message={msg.message} />
                ))}
                <div ref={chatEndRef} />
            </div>
            <div className="flex gap-2">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                    className="flex-1 border rounded px-3 py-2"
                    placeholder="메시지를 입력하세요"
                />
                <button
                    onClick={handleSend}
                    className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
                >
                    전송
                </button>
            </div>
        </div>
    );
};

export default ChatRoom;