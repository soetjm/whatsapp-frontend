import { useSelector } from "react-redux";
import {
  CallIcon,
  DotsIcon,
  SearchLargeIcon,
  VideoCallIcon,
} from "../../../svg";
import { capitalize } from "../../../utils/string";
import { getConversationName, getConversationPicture } from "../../../utils/chat";
import SocketContext from "../../../context/SocketContext";

function ChatHeader({ online, callUser, socket }) {
  const { activeConversation } = useSelector((state) => state.chat);
  const { user } = useSelector((state) => state.user);

  // Get the conversation name or user name for non-group chats
  const getConversationTitle = () => {
    if (activeConversation.isGroup) {
      return activeConversation.name;
    } else {
      const userName = getConversationName(user, activeConversation.users);
      return capitalize(userName.split(" ")[0]);
    }
  };

  // Get the conversation picture or the user's picture for non-group chats
  const getConversationAvatar = () => {
    if (activeConversation.isGroup) {
      return activeConversation.picture;
    } else {
      return getConversationPicture(user, activeConversation.users);
    }
  };

  return (
    <div className="h-[59px] dark:bg-dark_bg_2 flex items-center p16 select-none">
      {/* Container */}
      <div className="w-full flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-x-4">
          {/* Conversation Avatar */}
          <button className="btn">
            <img
              src={getConversationAvatar()}
              alt="conversation-avatar"
              className="w-full h-full rounded-full object-cover"
            />
          </button>

          {/* Conversation Title and Online Status */}
          <div className="flex flex-col">
            <h1 className="dark:text-white text-md font-bold">
              {getConversationTitle()}
            </h1>
            <span className="text-xs dark:text-dark_svg_2">
              {online ? "online" : ""}
            </span>
          </div>
        </div>

        {/* Right Section */}
        <ul className="flex items-center gap-x-2.5">
          <li onClick={callUser}>
            {/* <button className="btn">
              <VideoCallIcon />
            </button> */}
          </li>
          <li>
          
          </li>
         
          <li>
        
          </li>
          
          <li>
 
          </li>
        </ul>
      </div>
    </div>
  );
}

const ChatHeaderWithSocket = (props) => (
  <SocketContext.Consumer>
    {(socket) => <ChatHeader {...props} socket={socket} />}
  </SocketContext.Consumer>
);

export default ChatHeaderWithSocket;
