import React, { useState } from "react";
import ChatBody from "../common/chatBody";
import SearchChat from "../common/searchChat";
import { useDispatch, useSelector } from "react-redux";
import { askMessage, getSelectedChatId } from "../../store/chatsSlice";
import type { AppDispatch } from "../../store/store";

const Chat = () => {
  const [value, setValue] = useState("");
  const dispatch = useDispatch<AppDispatch>();
  const chatId = useSelector(getSelectedChatId());
  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  const onEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      if (chatId) {
        dispatch(askMessage({ payload: { content: value, _id: chatId } }));
      }
      setValue("");
    }
  };

  return (
    <div className="flex-1 flex flex-col">
      <SearchChat />

      <ChatBody />

      <div className="border-t border-[#e4e3e1] p-3 text-[#8b877f]">
        <input
          value={value}
          onChange={onChange}
          onKeyDown={onEnter}
          type="text"
          disabled={!chatId}
          placeholder="Напишите сообщение..."
          className="w-full px-3 py-2  placeholder-[#2b2f1f70] border rounded-lg focus:outline-none focus:ring focus:ring-green-500"
        />
      </div>
    </div>
  );
};

export default Chat;
