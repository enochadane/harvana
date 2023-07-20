import LoadingText from "./LoadingText";

export default function ChatBody({ messages }) {
  const chats = messages.map((msg) => {
    if (msg.from === undefined) {
      return (
        <div key={"loading"}>
          <LoadingText />
        </div>
      );
    } else if (msg.from === "user") {
      return (
        <div
          key={msg.time}
          className="user-text"
          style={{ fontSize: "16px", color: "#ffffff", fontWeight: "500" }}
        >
          {msg.msg}
        </div>
      );
    } else {
      return (
        <div
          key={msg.time}
          style={{ display: "flex", alignItems: "flex-start" }}
        >
          <div style={{ paddingRight: "6px" }}>
            <img
              id="chatbotavatar"
              src={`${import.meta.env.VITE_APP_DOMAIN}/logo_btn.png`}              
              alt=""
              height={28}
              width={28}
            />
          </div>
          <div
            className="bot-text"
            style={{ fontSize: "16px", color: "#848484", fontWeight: "500" }}
          >
            {msg.msg}
          </div>
        </div>
      );
    }
  });
  return (
    <div
      id="chat-list"
      className="overflow-auto"
      data-mdb-perfect-scrollbar="true"
      style={{
        backgroundColor: "#F5F5F5",
        width: "100%",
        height: "100%",
        display: "flex",
        flexFlow: "column",
        padding: "30px 20px 20px 20px",
        overflowY: "scroll",
      }}
    >
      {chats}
    </div>
  );
}
