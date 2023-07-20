import ChatBody from "./ChatBody";

export default function ChatBox({ show, cancel, messages, send }) {
  const sendAction = () => {
    const value = document.getElementById("chatvalue").value.trim();
    
    if (value || value.length !== 0) {
      send(value);
      document.getElementById("chatvalue").value = "";
    }
  };
  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      sendAction();
    }
  };
  return (
    <div className={`chat-box ${show ? "show" : ""}`}>
      <div
        className="chat-head"
        style={{
          padding: "22px 17px 22px 20px",
          lineHeight: "normal",
        }}
      >
        <div
          style={{
            display: "flex",
          }}
        >
          <img
            style={{ objectFit: "contain" }}
            src={`${import.meta.env.VITE_APP_DOMAIN}/chat_btn.png`}                          
            alt=""
            width={36}
            height={36}
          />
          <div style={{ paddingLeft: "12px" }}>
            <p
              style={{
                padding: "0px",
                margin: "0px",
                fontWeight: "700",
                fontSize: "18px",
                color: "black",
              }}
            >
              Toppin Concierge
            </p>
            <p
              style={{
                padding: "0px",
                margin: "0px",
                fontWeight: "400",
                fontSize: "14px",
                color: "#979797",
              }}
            >
              Online
            </p>
          </div>
        </div>

        <div
          style={{ paddingBottom: "12px", cursor: "pointer" }}
          onClick={cancel}
        >
          <img
            src={`${import.meta.env.VITE_APP_DOMAIN}/close_btn.png`}        
            alt=""
            height={12}
            width={12}
          />
        </div>
      </div>
      <ChatBody messages={messages} />

      <div
        style={{
          display: "flex",
          width: "100%",
          // padding: "10px",
          alignItems: "center",
        }}
      >
        <input
          className="harvastinput"
          id="chatvalue"
          type="text"
          placeholder="Type your questions here..."
          enterKeyHint="send"
          onKeyDown={handleKeyDown}
          style={{
            lineHeight: "24px",
            border: "0px",
            outline: "none",
            boxShadow: "none",
            borderColor: "transparent"
          }}
        ></input>
        <div
          style={{ cursor: "pointer" }}
          onClick={() => {
            sendAction();
          }}
        >
          <img            
            src={`${import.meta.env.VITE_APP_DOMAIN}/icon-send.png`}            
            alt=""
            height={20}
            width={20}
            style={{ marginRight: "17px" }}
          />
        </div>
      </div>
      <hr
        style={{
          height: "1px",
          width: "100%",
          border: "1px solid #ECECEC",
          margin: "0px",
          padding: "0px",
        }}
      />

      <p
        style={{
          fontWeight: "500",
          fontSize: "12px",
          textAlign: "center",
          color: "#848484",
          margin: "0px",
          paddingBottom: "12px",
          paddingTop: "11px",
          lineHeight: "normal",
        }}
      >
        Powered by{" "}
        <a
          href="https://harvast.com"
          style={{
            color: "#2262DB",
            textDecoration: "underline",
            textDecorationColor: "#2262DB",
          }}
        >
          Harvast
        </a>
      </p>
    </div>
  );
}
