import { useEffect, type ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../../../store/store";
import {
  getSelectedChatId,
  loadChats,
  loadMessagesByChatId,
} from "../../../store/chatsSlice";
import useResponsiveRedirect from "../../../hooks/useResponsiveRedirect";

const AppLoader = ({ children }: { children: ReactNode }) => {
  const dispatch = useDispatch<AppDispatch>();
  const selectedChatId = useSelector(getSelectedChatId());

  useEffect(() => {
    dispatch(loadChats());
  }, []);

  useResponsiveRedirect();

  useEffect(() => {
    if (selectedChatId) {
      dispatch(loadMessagesByChatId({ payload: { _id: selectedChatId } }));
    }
  }, [selectedChatId]);

  return children;
};

export default AppLoader;
