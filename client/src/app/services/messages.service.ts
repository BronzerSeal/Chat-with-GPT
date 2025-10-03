import httpService from "./http.service";

const messagesEndpoint = "chats/";

const messagesService = {
  loadSelectedChatMessages: async (chatId: string) => {
    const { data } = await httpService.get(
      messagesEndpoint + chatId + "/getMessages"
    );
    return data;
  },
};

export default messagesService;
