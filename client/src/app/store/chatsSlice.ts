import {
  createAction,
  createSlice,
  type Dispatch,
  type PayloadAction,
} from "@reduxjs/toolkit";
import { nanoid } from "nanoid";
import gptService from "../services/gpt.service";
import type { RootState } from "./store";
import chatService from "../services/chat.service";
import messagesService from "../services/messages.service";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export interface Chat {
  _id: string;
  title: string;
}

interface ChatState {
  chats: Chat[];
  activeChatId: string | null;
  messages: Message[];
  messageLoading: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: ChatState = {
  chats: [],
  activeChatId: null,
  messages: [],
  messageLoading: false,
  loading: false,
  error: null,
};

const chatsSlice = createSlice({
  name: "chats",
  initialState,
  reducers: {
    chatsRequested: (state) => {
      state.loading = true;
    },
    chatsReceived: (state, action) => {
      state.chats = action.payload;
      state.loading = false;
      state.activeChatId =
        action.payload.length > 0 ? action.payload[0]._id : null;
    },
    chatsRequestFailed: (state, action) => {
      state.error = action.payload;
      state.loading = false;
    },
    chatDeleted: (state, action) => {
      const chats = state.chats.filter((chat) => chat._id !== action.payload);
      state.chats = chats;
      state.activeChatId = state.chats.length > 0 ? state.chats[0]._id : null;
    },
    createChatSlice: (state, action) => {
      state.chats.push({
        _id: action.payload._id,
        title: action.payload.title,
      });
      state.activeChatId = action.payload._id;
    },
    setActiveChat: (state, action: PayloadAction<string>) => {
      state.activeChatId = action.payload;
    },
    MessageRequested: (state) => {
      state.messageLoading = true;
    },
    MessageRequestFailed: (state) => {
      state.messageLoading = false;
    },
    addMessage: (state, action) => {
      state.messages.push(action.payload);
      state.messageLoading = false;
    },
    setMessages: (state, action) => {
      state.messages = action.payload;
      state.messageLoading = false;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

const { reducer: chatReducer, actions } = chatsSlice;

const {
  chatsRequested,
  chatsRequestFailed,
  createChatSlice,
  chatsReceived,
  setActiveChat,
  chatDeleted,
  MessageRequested,
  MessageRequestFailed,
  addMessage,
  setMessages,
} = actions;

const chatCreateRequested = createAction("chats/chatCreateRequested");
const createChatFailed = createAction("chats/createChatFailed");
const chatDeleteRequested = createAction("chats/chatDeleteRequested");
const chatDeleteFailed = createAction("chats/chatDeleteFailed");

export const loadChats = () => async (dispatch: Dispatch) => {
  dispatch(chatsRequested());
  try {
    const chats = await chatService.getChats();
    dispatch(chatsReceived(chats));
  } catch (error) {
    console.log(error);
    dispatch(chatsRequestFailed(error));
  }
};

export const createChat =
  ({ payload }: { payload: { title: string } }) =>
  async (dispatch: Dispatch) => {
    dispatch(chatCreateRequested());
    const { title } = payload;
    const _id = nanoid();
    try {
      const content = await chatService.createChat(title, _id);
      dispatch(createChatSlice(content));
    } catch (error: any) {
      console.log(error);
      dispatch(createChatFailed());
    }
  };

export const deleteChat =
  ({ payload }: { payload: { _id: string } }) =>
  async (dispatch: Dispatch) => {
    const { _id } = payload;
    dispatch(chatDeleteRequested());
    try {
      await chatService.deleteChat(_id);
      dispatch(chatDeleted(_id));
    } catch (error) {
      console.log(error);
      dispatch(chatDeleteFailed());
    }
  };

export const askMessage =
  ({ payload }: { payload: { content: string; _id: string } }) =>
  async (dispatch: Dispatch) => {
    const { content, _id } = payload;
    dispatch(MessageRequested());
    try {
      const response = await gptService.askGPT(_id, content);
      {
        Object.keys(response).map((res) => dispatch(addMessage(response[res])));
      }
    } catch (error: unknown) {
      console.log(error);
      dispatch(MessageRequestFailed());
    }
  };

export const loadMessagesByChatId =
  ({ payload }: { payload: { _id: string } }) =>
  async (dispatch: Dispatch) => {
    const { _id } = payload;
    dispatch(MessageRequested());
    try {
      const response = await messagesService.loadSelectedChatMessages(_id);
      dispatch(setMessages(response));
    } catch (error) {
      console.log(error);
      dispatch(MessageRequestFailed());
    }
  };

export const getChats = () => (state: RootState) => {
  return state.chats.chats ?? null;
};
export const getSelectedChatId = () => (state: RootState) => {
  return state.chats.activeChatId ?? null;
};
export const getSelectedChat = () => (state: RootState) => {
  return state.chats.chats
    ? state.chats.chats.find((c) => c._id === state.chats.activeChatId)
    : null;
};
export const changeSelectedChat = (id: string) => (dispatch: Dispatch) => {
  dispatch(setActiveChat(id));
};

export const getSelectedChatMessages = () => (state: RootState) => {
  return state.chats.messages;
};
export const getMessagesLoading = () => (state: RootState) => {
  return state.chats.messageLoading;
};

export default chatReducer;
