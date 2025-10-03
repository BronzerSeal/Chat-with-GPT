import { useSelector } from "react-redux";
import {
  getMessagesLoading,
  getSelectedChat,
  getSelectedChatMessages,
} from "../../store/chatsSlice";
import ChatText from "./chatText";
import { LoadingSpinner } from "./loadingSpinner";

const ChatBody = () => {
  const chat = useSelector(getSelectedChat());
  const messages = useSelector(getSelectedChatMessages());
  const messagesLoading = useSelector(getMessagesLoading());
  if (!chat) {
    return (
      <div className="flex-1 overflow-y-auto p-4 text-[#2b2f1f70]">
        <p>{`<- Create your first chat`}</p>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-4 text-[#2b2f1f70] ">
      {messages.length === 0 && <p>История сообщений будет тут...</p>}
      {messages.map((message, index) => (
        <div
          key={index}
          className={`flex ${
            message.role === "user" ? "justify-end" : "justify-start"
          } `}
        >
          <ChatText variant={message.role} message={message.content} />
        </div>
      ))}
      {messagesLoading && (
        <div className="flex justify-center mt-2">
          <LoadingSpinner />
        </div>
      )}
    </div>
  );
};

export default ChatBody;
