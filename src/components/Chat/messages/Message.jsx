import moment from "moment";
import TraingleIcon from "../../../svg/triangle";

export default function Message({ message, me }) {
  const { sender, conversation, createdAt } = message;
  const isGroup = conversation.isGroup;
  const messageDate = moment(createdAt).format("HH:mm");

  return (
    <div
      className={`w-full flex mt-2 space-x-3 max-w-xs ${
        me ? "ml-auto justify-end" : ""
      }`}
    >
      {/* Message Container */}
      <div className="relative">
        {/* Sender's Picture for Group Chat */}
        {!me && isGroup && (
          <div className="absolute top-0.5 left-[-37px]">
            <img
              src={sender.picture}
              alt="Sender"
              className="w-8 h-8 rounded-full"
            />
          </div>
        )}
        {/* Message Box */}
        <div
          className={`relative h-full dark:text-dark_text_1 p-2 rounded-lg ${
            me ? "bg-green_3" : "dark:bg-dark_bg_2"
          }`}
        >
          {/* Message Text */}
          <p className="float-left h-full text-sm pb-4 pr-8">{message.message}</p>

          {/* Message Date */}
          <span className="absolute right-1.5 bottom-1.5 text-xs text-dark_text_5 leading-none">
            {messageDate}
          </span>

          {/* Triangle Indicator for Incoming Messages */}
          {!me && (
            <TraingleIcon className="dark:fill-dark_bg_2 rotate-[60deg] absolute top-[-5px] -left-1.5" />
          )}
        </div>
      </div>
    </div>
  );
}
