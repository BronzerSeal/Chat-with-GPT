import httpService from "./http.service";

const gptEndpoint = "chats/";

const gptService = {
  askGPT: async (_id: string, content: string) => {
    const { data } = await httpService.post(gptEndpoint + _id + "/askMessage", {
      content,
    });
    return data;
  },
};

export default gptService;
