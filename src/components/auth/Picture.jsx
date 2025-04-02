import { useRef, useState } from "react";

export default function Picture({
  readablePicture,
  setReadablePicture,
  setPicture,
}) {
  const [error, setError] = useState("");
  const inputRef = useRef();

  // Function to validate picture file type and size
  const validatePicture = (pic) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(pic.type)) {
      return `${pic.name} format is not supported.`;
    } else if (pic.size > 1024 * 1024 * 5) { // 5MB limit
      return `${pic.name} is too large, maximum 5mb allowed.`;
    }
    return null;
  };

  // Function to handle picture upload
  const handlePicture = (e) => {
    const pic = e.target.files[0];
    const errorMessage = validatePicture(pic);
    if (errorMessage) {
      setError(errorMessage);
      return;
    }

    setError("");
    setPicture(pic);

    // Read the picture as Data URL
    const reader = new FileReader();
    reader.readAsDataURL(pic);
    reader.onload = (e) => setReadablePicture(e.target.result);
  };

  // Function to handle picture removal
  const handleChangePic = () => {
    setPicture(null);
    setReadablePicture(null);
  };

  return (
    <div className="mt-8 content-center dark:text-dark_text_1 space-y-1">
      <label htmlFor="picture" className="text-sm font-bold tracking-wide">
        Picture (Optional)
      </label>

      {readablePicture ? (
        <div>
          <img
            src={readablePicture}
            alt="profile"
            className="w-20 h-20 object-cover rounded-full"
          />
          {/* Remove picture option */}
          <div
            className="mt-2 w-20 py-1 dark:bg-dark_bg_3 rounded-md text-xs font-bold flex items-center justify-center cursor-pointer"
            onClick={handleChangePic}
          >
            Remove
          </div>
        </div>
      ) : (
        <div
          className="w-full h-12 dark:bg-dark_bg_3 rounded-md font-bold flex items-center justify-center cursor-pointer"
          onClick={() => inputRef.current.click()}
        >
          Upload picture
        </div>
      )}

      {/* File input (hidden) */}
      <input
        type="file"
        name="picture"
        id="picture"
        hidden
        ref={inputRef}
        accept="image/png,image/jpeg,image/webp"
        onChange={handlePicture}
      />

      {/* Error message display */}
      {error && (
        <div className="mt-2">
          <p className="text-red-400">{error}</p>
        </div>
      )}
    </div>
  );
}
