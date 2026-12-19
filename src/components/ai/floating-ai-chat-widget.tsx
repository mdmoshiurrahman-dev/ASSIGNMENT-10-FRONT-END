export default function FloatingAiChatWidget() {
  return (
    <div className="fixed bottom-4 right-4 bg-primary p-2 rounded-full">
      <ChatBubble />
    </div>
  );
}

function ChatBubble() {
  return <div className="bg-white p-2 rounded text-sm">Chat</div>;
}
