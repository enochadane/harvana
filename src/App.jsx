import { useEffect, useState } from "react";
import ChatBox from "./ChatBox";

function App() {
  const [showChatBox, setShowChatBox] = useState(false);
  const [messages, setMessages] = useState([]);
  const [uuid, setUuid] = useState("");

  let scriptElement = document.querySelector(
    `script[data-uniq-id="3d4ef947-3f28-4434-a1e3-49c2a29403a7"]`
  );
  let apiKey = scriptElement.getAttribute("data-api-key");
  let domain = scriptElement.getAttribute("data-domain");

  async function sendMsg(msg, show = true) {
    let botApiKey = apiKey;

    const umsg = {
      time: Date.now(),
      from: "user",
      msg: msg,
    };
    if (show) {
      setMessages([...messages, umsg, {}]);
    }

    let body = {
      message: msg,
      botApiKey,
      ...(uuid !== "" && { conversation_uuid: uuid }),
    };

    console.log(domain, JSON.stringify(body), "chat_support req body");

    try {
      const response = await fetch(`https://${domain}/api/chat_support`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(body),
      });
      console.log(response, "chat_support api response");
      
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
    } catch (error) {
      console.log("Error in sendMsg: ", error);
      return {
        error: true,
        message: "An error occurred while connecting to chat_support",
      };
    }
  }

  useEffect(() => {
    if (messages.length === 0) {
      setMessages([{}]);
      sendMsg("hi", false);
    } else {
      const chatList = document.getElementById("chat-list");
      chatList.scrollTop = chatList.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    const timer = setTimeout(() => {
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
