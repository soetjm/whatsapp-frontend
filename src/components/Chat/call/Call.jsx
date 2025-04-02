import { useState } from "react";
import CallAcions from "./CallAcions";
import CallArea from "./CallArea";
import Header from "./Header";
import Ringing from "./Ringing";

export default function Call({
  call,
  setCall,
  callAccepted,
  myVideo,
  stream,
  userVideo,
  answerCall,
  show,
  endCall,
  totalSecInCall,
  setTotalSecInCall,
}) {
  const { receivingCall, callEnded, name, picture } = call;
  const [showActions, setShowActions] = useState(false);
  const [toggle, setToggle] = useState(false);

  // Helper function to toggle video view size
  const handleToggleVideo = () => {
    setToggle((prev) => !prev);
  };

  // Video call container class based on whether receiving a call or call accepted
  const callContainerClass = `fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[550px] z-10 rounded-2xl overflow-hidden callbg ${receivingCall && !callAccepted ? "hidden" : ""}`;

  return (
    <>
      {/* Call Container */}
      <div
        className={callContainerClass}
        onMouseOver={() => setShowActions(true)}
        onMouseOut={() => setShowActions(false)}
      >
        {/* Header */}
        <Header />

        {/* Call Area */}
        <CallArea
          name={name}
          totalSecInCall={totalSecInCall}
          setTotalSecInCall={setTotalSecInCall}
          callAccepted={callAccepted}
        />

        {/* Call Actions */}
        {showActions && <CallAcions endCall={endCall} />}

        {/* Video Streams */}
        <div>
          {/* User Video */}
          {callAccepted && !callEnded && (
            <div>
              <video
                ref={userVideo}
                playsInline
                muted
                autoPlay
                className={toggle ? "SmallVideoCall" : "largeVideoCall"}
                onClick={handleToggleVideo}
              />
            </div>
          )}

          {/* My Video */}
          {stream && (
            <div>
              <video
                ref={myVideo}
                playsInline
                muted
                autoPlay
                className={`${toggle ? "largeVideoCall" : "SmallVideoCall"} ${showActions ? "moveVideoCall" : ""}`}
                onClick={handleToggleVideo}
              />
            </div>
          )}
        </div>
      </div>

      {/* Ringing */}
      {receivingCall && !callAccepted && (
        <Ringing
          call={call}
          setCall={setCall}
          answerCall={answerCall}
          endCall={endCall}
        />
      )}

      {/* Calling Ringtone */}
      {!callAccepted && show && <audio src="../../../../audio/ringing.mp3" autoPlay loop />}
    </>
  );
}

