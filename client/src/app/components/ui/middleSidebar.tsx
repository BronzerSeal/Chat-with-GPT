import { useDispatch, useSelector } from "react-redux";
import {
  changeSelectedChat,
  createChat,
  deleteChat,
  getChats,
  getSelectedChatId,
  type Chat,
} from "../../store/chatsSlice";
import type { AppDispatch, RootState } from "../../store/store";
import * as Dialog from "@radix-ui/react-dialog";
import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";

const MiddleSidebar = () => {
  const itemClasses =
    "px-3 py-3 cursor-pointer text-[#94959b] hover:bg-[#e6e1db]/30 rounded-[10px]";

  const activeItemClasses =
    "px-3 py-3 cursor-pointer text-[#435362] font-bold bg-[#e6e1db] rounded-[10px]";

  const dispatch = useDispatch<AppDispatch>();
  const chats = useSelector<RootState, Chat[]>(getChats());
  const activeChatId = useSelector(getSelectedChatId());

  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [chatValue, setChatValue] = useState("");

  const navigate = useNavigate();
  const changeChat = (chatId: string) => {
    navigate(`/chat/${chatId}`);
    dispatch(changeSelectedChat(chatId));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    dispatch(createChat({ payload: { title: chatValue } }));
    setChatValue("");
    setIsDialogOpen(false);
  };

  const handleDeleteChat = (_id: string) => {
    dispatch(deleteChat({ payload: { _id } }));
  };

  return (
    <>
      <div className="w-[280px] border-r border-[#ddd] overflow-y-auto p-[20px] hidden md:block">
        {chats.length === 0 ? (
          <>
            <div
              className={activeItemClasses}
              onClick={() => setIsDialogOpen(true)}
            >
              Create first chat
            </div>

            <Dialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                <Dialog.Content className="fixed left-1/2 top-1/2 w-[400px] -translate-x-1/2 -translate-y-1/2 bg-[#ddd6cb] rounded-xl p-6 shadow-lg">
                  <Dialog.Title className="text-lg font-bold text-gray-900">
                    Create your first chat
                  </Dialog.Title>
                  <Dialog.Description className="text-sm text-gray-500 mt-2">
                    Enter a title for your chat below
                  </Dialog.Description>

                  <form
                    className="mt-4 flex flex-col gap-3"
                    onSubmit={handleSubmit}
                  >
                    <input
                      value={chatValue}
                      onChange={(e) => setChatValue(e.target.value)}
                      className="border rounded p-2 bg-white  border-gray-300 text-gray-900 placeholder-gray-400"
                      placeholder="Chat title"
                    />
                    <div className="flex justify-end gap-2 mt-4 ">
                      <Dialog.Close className="px-4 py-2 rounded border bg-gray-100 text-gray-700 hover:bg-[#797063]/10">
                        Cancel
                      </Dialog.Close>
                      <button
                        type="submit"
                        className="px-4 py-2  rounded bg-[#797063] text-white hover:bg-[#5c554b]"
                      >
                        Create
                      </button>
                    </div>
                  </form>

                  <Dialog.Close className="absolute right-3 top-3">
                    ✕
                  </Dialog.Close>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </>
        ) : (
          <div className="flex flex-col gap-1.5">
            {chats.map((chat) => (
              <div
                key={chat._id}
                className={`flex justify-between ${
                  chat._id === activeChatId ? activeItemClasses : itemClasses
                }`}
                onClick={() => changeChat(chat._id)}
              >
                {chat.title}
                {chat._id === activeChatId && (
                  <X onClick={() => handleDeleteChat(chat._id)} />
                )}
              </div>
            ))}

            <div
              className={`${itemClasses} bg-[#e6e1db]/20`}
              onClick={() => setIsDialogOpen(true)}
            >
              Create new chat
            </div>

            <Dialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                <Dialog.Content className="fixed left-1/2 top-1/2 w-[400px] -translate-x-1/2 -translate-y-1/2 bg-[#ddd6cb] rounded-xl p-6 shadow-lg">
                  <Dialog.Title className="text-lg font-bold text-gray-900">
                    Create your new chat
                  </Dialog.Title>
                  <Dialog.Description className="text-sm text-gray-500 mt-2">
                    Enter a title for your chat below
                  </Dialog.Description>

                  <form
                    className="mt-4 flex flex-col gap-3"
                    onSubmit={handleSubmit}
                  >
                    <input
                      value={chatValue}
                      onChange={(e) => setChatValue(e.target.value)}
                      className="border rounded p-2 bg-white  border-gray-300 text-gray-900 placeholder-gray-400"
                      placeholder="Chat title"
                    />
                    <div className="flex justify-end gap-2 mt-4 ">
                      <Dialog.Close className="px-4 py-2 rounded border bg-gray-100 text-gray-700 hover:bg-[#797063]/10">
                        Cancel
                      </Dialog.Close>
                      <button
                        type="submit"
                        className="px-4 py-2  rounded bg-[#797063] text-white hover:bg-[#5c554b]"
                      >
                        Create
                      </button>
                    </div>
                  </form>

                  <Dialog.Close className="absolute right-3 top-3">
                    ✕
                  </Dialog.Close>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        )}
      </div>
      <div className="md:hidden ">
        <div className="p-6">
          <h1 className="text-[24px] text-[#2b2f1f] font-bold">Inbox</h1>
        </div>
        <div className=" border-r border-[#ddd] overflow-y-auto p-[20px] ">
          {chats.length === 0 ? (
            <>
              <div
                className={activeItemClasses}
                onClick={() => setIsDialogOpen(true)}
              >
                Create first chat
              </div>

              <Dialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                  <Dialog.Content className="fixed left-1/2 top-1/2 w-[400px] -translate-x-1/2 -translate-y-1/2 bg-[#ddd6cb] rounded-xl p-6 shadow-lg">
                    <Dialog.Title className="text-lg font-bold text-gray-900">
                      Create your first chat
                    </Dialog.Title>
                    <Dialog.Description className="text-sm text-gray-500 mt-2">
                      Enter a title for your chat below
                    </Dialog.Description>

                    <form
                      className="mt-4 flex flex-col gap-3"
                      onSubmit={handleSubmit}
                    >
                      <input
                        value={chatValue}
                        onChange={(e) => setChatValue(e.target.value)}
                        className="border rounded p-2 bg-white  border-gray-300 text-gray-900 placeholder-gray-400"
                        placeholder="Chat title"
                      />
                      <div className="flex justify-end gap-2 mt-4 ">
                        <Dialog.Close className="px-4 py-2 rounded border bg-gray-100 text-gray-700 hover:bg-[#797063]/10">
                          Cancel
                        </Dialog.Close>
                        <button
                          type="submit"
                          className="px-4 py-2  rounded bg-[#797063] text-white hover:bg-[#5c554b]"
                        >
                          Create
                        </button>
                      </div>
                    </form>

                    <Dialog.Close className="absolute right-3 top-3">
                      ✕
                    </Dialog.Close>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </>
          ) : (
            <div className="flex flex-col gap-1.5">
              {chats.map((chat) => (
                <div
                  key={chat._id}
                  className={`flex justify-between ${itemClasses} bg-[#e6e1db]/70 text-gray-500`}
                  onClick={() => changeChat(chat._id)}
                >
                  {chat.title}
                  <X
                    onClick={(e) => {
                      handleDeleteChat(chat._id);
                      e.stopPropagation();
                    }}
                  />
                </div>
              ))}

              <div
                className={`${itemClasses} bg-[#e6e1db]/20 `}
                onClick={() => setIsDialogOpen(true)}
              >
                Create new chat
              </div>

              <Dialog.Root open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <Dialog.Portal>
                  <Dialog.Overlay className="fixed inset-0 bg-black/50" />
                  <Dialog.Content className="fixed left-1/2 top-1/2 w-[400px] -translate-x-1/2 -translate-y-1/2 bg-[#ddd6cb] rounded-xl p-6 shadow-lg">
                    <Dialog.Title className="text-lg font-bold text-gray-900">
                      Create your new chat
                    </Dialog.Title>
                    <Dialog.Description className="text-sm text-gray-500 mt-2">
                      Enter a title for your chat below
                    </Dialog.Description>

                    <form
                      className="mt-4 flex flex-col gap-3"
                      onSubmit={handleSubmit}
                    >
                      <input
                        value={chatValue}
                        onChange={(e) => setChatValue(e.target.value)}
                        className="border rounded p-2 bg-white  border-gray-300 text-gray-900 placeholder-gray-400"
                        placeholder="Chat title"
                      />
                      <div className="flex justify-end gap-2 mt-4 ">
                        <Dialog.Close className="px-4 py-2 rounded border bg-gray-100 text-gray-700 hover:bg-[#797063]/10">
                          Cancel
                        </Dialog.Close>
                        <button
                          type="submit"
                          className="px-4 py-2  rounded bg-[#797063] text-white hover:bg-[#5c554b]"
                        >
                          Create
                        </button>
                      </div>
                    </form>

                    <Dialog.Close className="absolute right-3 top-3">
                      ✕
                    </Dialog.Close>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          )}
        </div>
        <div>
          <p>Hello</p>
        </div>
      </div>
    </>
  );
};

export default MiddleSidebar;
