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
        <div key={msg.time} className="user-text">
          {msg.msg}
        </div>
      );
    } else {
      return (
        <div
          key={msg.time}
          style={{ display: "flex", alignItems: "flex-start" }}
        >
          <div style={{ paddingRight: "12px" }}>
            <img
              src="https://d3tcb4ubx62w4o.cloudfront.net/logo_btn.png"
              alt=""
              height={28}
              width={28}
            />
          </div>
          <div className="bot-text">{msg.msg}</div>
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
        padding: "10px",
        overflowY: "scroll",
      }}
    >
      {chats}
    </div>
  );
}
