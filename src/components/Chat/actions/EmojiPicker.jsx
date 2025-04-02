import EmojiPicker from "emoji-picker-react";
import { useEffect, useState } from "react";
import { CloseIcon, EmojiIcon } from "../../../svg";

export default function EmojiPickerApp({
  textRef,
  message,
  setMessage,
  showPicker,
  setShowPicker,
  setShowAttachments,
}) {
  const [cursorPosition, setCursorPosition] = useState(0);

  useEffect(() => {
    // Adjust cursor position after emoji insertion
    if (cursorPosition !== undefined) {
      textRef.current.selectionEnd = cursorPosition;
    }
  }, [cursorPosition]);

  const toggleEmojiPicker = () => {
    setShowAttachments(false);  // Hide attachments when toggling emoji picker
    setShowPicker((prev) => !prev);  // Toggle emoji picker visibility
  };

  const handleEmojiSelection = (emojiData) => {
    const { emoji } = emojiData;
    const ref = textRef.current;
    
    ref.focus();
    
    // Get the text before and after the cursor
    const start = message.substring(0, ref.selectionStart);
    const end = message.substring(ref.selectionStart);
    
    // Insert the emoji at the cursor position
    const newMessage = start + emoji + end;
    setMessage(newMessage);
    
    // Update cursor position after emoji insertion
    setCursorPosition(start.length + emoji.length);
  };

  return (
    <li className="w-full">
      <button
        className="btn"
        type="button"
        onClick={toggleEmojiPicker}
      >
        {showPicker ? (
          <CloseIcon className="dark:fill-dark_svg_1" />
        ) : (
          <EmojiIcon className="dark:fill-dark_svg_1" />
        )}
      </button>

      {/* Emoji picker display */}
      {showPicker && (
        <div className="openEmojiAnimation absolute bottom-[60px] left-[-0.5px] w-full">
          <EmojiPicker theme="dark" onEmojiClick={handleEmojiSelection} />
        </div>
      )}
    </li>
  );
}
