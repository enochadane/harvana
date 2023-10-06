import { useEffect, useState } from "react";
import { useLocation } from 'react-router-dom';
import ChatBox from "./ChatBox";
import styleFactory from "./styleFactory";
function App() {
  const [showChatBox, setShowChatBox] = useState(false);
  const [messages, setMessages] = useState([]);
  const [uuid, setUuid] = useState("");
  const location = useLocation();
  console.log('Test');
  console.log(location);

  async function sendMsg(msg, show = true, location = '') {
    console.log(uuid);
    const style = styleFactory();
    console.log('Style');
    console.log(style);
    let botId = 'f232a3d8-4381-11ee-bd32-c2984577f01e';
    console.log(botId);
    try {
      console.log('Location');
      console.log(location.search);
    } catch (e) {
      console.log('Error');
      console.log(e);
    }
    const umsg = {
      time: Date.now(),
      from: "user",
      msg: msg,
    };
    if (show) {
      setMessages([...messages, umsg, {}]);
    }

    // const bmsg = await simulateAPICall();
    let body = {
      message: msg,
      botId: botId,
      ...(uuid !== "" && { conversation_uuid: uuid })
    };
    console.log(body);
    const response = await fetch(
      "https://app.dev-api.qanvass.net/dev/support",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      }
    );
    const result = await response.json();
    const bmsg = {
      time: Date.now(),
      from: "bot",
      msg: result.message,
    };
    if (show) {
      setMessages([...messages, umsg, bmsg]);
    } else {
      setMessages([...messages, bmsg]);
    }

    setUuid(result.conversation_uuid);
  }

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{}]);
      // console.log("sss");
      sendMsg("hi", false, location);
    } else {
      const chatList = document.getElementById("chat-list");
      chatList.scrollTop = chatList.scrollHeight;
    }
  }, [messages, location]);

  useEffect(() => {
    const timer = setTimeout(() => {
      console.log(window.innerWidth);
      if (window.innerWidth >= 1024) {
        setShowChatBox(true);
      }
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <ChatBox
        show={showChatBox}
        cancel={() => {
          setShowChatBox(false);
        }}
        send={sendMsg}
        messages={messages}
      />
      <div
        className={`floating-button ${showChatBox ? "clicked" : ""}`}
        onClick={() => {
          setShowChatBox(true);
        }}
      >
        <img
          src={`${import.meta.env.VITE_APP_DOMAIN}/logo_btn.png`}
          alt=""
          width={60}
        />
      </div>
    </>
  );
}

export default App;
