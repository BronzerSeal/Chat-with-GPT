import { useParams } from "react-router-dom";
import Chat from "../components/ui/chat";
import LeftSidebar from "../components/ui/leftSidebar";
import MiddleSidebar from "../components/ui/middleSidebar";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { changeSelectedChat } from "../store/chatsSlice";
import type { AppDispatch } from "../store/store";

const MainPage = () => {
  const { chatId } = useParams();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    if (chatId) {
      dispatch(changeSelectedChat(chatId));
    }
  }, [chatId, dispatch]);

  return (
    <div className="flex h-[100vh]">
      <LeftSidebar />
      <div className="hidden md:flex ">
        <MiddleSidebar />
      </div>

      <Chat />
    </div>
  );
};

export default MainPage;
