import httpService from "./http.service";

const chatsEndpoint = "chats/";

const chatService = {
  createChat: async (title: string, _id: string) => {
    const { data } = await httpService.post(chatsEndpoint + "createChat", {
      title,
      _id,
    });
    return data;
  },
  getChats: async () => {
    const { data } = await httpService.get(chatsEndpoint);
    return data;
  },
  deleteChat: async (chatId: string) => {
    await httpService.post(chatsEndpoint + "deleteChat", {
      _id: chatId,
    });
  },
};

export default chatService;
