import { useSelector } from "react-redux";
import { checkOnlineStatus } from "../../../utils/chat";
import Conversation from "./Conversation";

export default function Conversations({ onlineUsers, typing }) {
  const { conversations, activeConversation } = useSelector((state) => state.chat);
  const { user } = useSelector((state) => state.user);

  // Filter conversations based on latest messages, active conversation, or group
  const filteredConversations = conversations.filter(
    (c) =>
      c.latestMessage ||
      c._id === activeConversation._id ||
      c.isGroup === true
  );

  return (
    <div className="convos scrollbar">
      <ul>
        {filteredConversations.map((convo) => {
          const isOnline = !convo.isGroup && checkOnlineStatus(onlineUsers, user, convo.users);
          
          return (
            <Conversation
              key={convo._id}
              convo={convo}
              online={isOnline}
              typing={typing}
            />
          );
        })}
      </ul>
    </div>
  );
}
