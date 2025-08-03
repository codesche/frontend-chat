import axios from "axios";
import { API_BASE_URL } from "../config";

export const createRoom = async (name) => {
  const res = await axios.post(`${API_BASE_URL}/chat/rooms?name=${name}`);
  return res.data;
};

export const fetchRooms = async () => {
  const res = await axios.get(`${API_BASE_URL}/chat/rooms`);
  return res.data;
};

export const fetchMessages = async (roomId) => {
  const res = await axios.get(`${API_BASE_URL}/chat/messages?roomId=${roomId}`);
  return res.data;
};
