const ChatText = ({
  variant = "user",
  message,
}: {
  variant?: "user" | "assistant";
  message: string;
}) => {
  if (variant === "user") {
    return (
      <div className="max-w-[600px] p-2 text-black bg-[#f4f4f4] rounded-[10px] inline-block  mb-1">
        {message}
      </div>
    );
  }
  return <p>{message}</p>;
};

export default ChatText;
