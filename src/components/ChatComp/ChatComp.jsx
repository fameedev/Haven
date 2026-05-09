import React, { useState, useRef, useEffect } from "react";
import "./chatcomp.css";
import { Send } from "lucide-react";
import { ref, push, onValue } from "firebase/database";
import { db } from "../../firebase";

const avatars = [
    "/user/user.png",
    "/user/astro.png",
];

const ChatComp = () => {

    const [top, setTop] = useState(window.innerHeight * 0.55);
    const [activeTab, setActiveTab] = useState("chat");
    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState([]);

    const underlineRef = useRef(null);
    const tabsRef = useRef({});

    const startResize = (e) => {

        e.preventDefault();

        const onMove = (e) => {

            let newTop = e.clientY;

            const minTop = window.innerHeight * 0.09;
            const maxTop = window.innerHeight * 0.80;

            if (newTop < minTop) newTop = minTop;
            if (newTop > maxTop) newTop = maxTop;

            setTop(newTop);
        };

        const onUp = () => {

            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);

        };

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);

    };

    useEffect(() => {

        const el = tabsRef.current[activeTab];
        const underline = underlineRef.current;

        if (el && underline) {

            underline.style.width = `${el.offsetWidth}px`;
            underline.style.left = `${el.offsetLeft}px`;

        }

    }, [activeTab]);

    useEffect(() => {

        const messagesRef = ref(db, "rooms/library-lounge/messages");

        onValue(messagesRef, (snapshot) => {

            const data = snapshot.val();

            if (data) {

                const loadedMessages = Object.entries(data)
                    .map(([id, value]) => ({
                        id,
                        ...value
                    }))
                    .sort((a, b) => a.createdAt - b.createdAt);

                setMessages(loadedMessages);

            } else {

                setMessages([]);

            }

        });

    }, []);

    useEffect(() => {

        const container = document.querySelector(".messages-chat");

        if(container){
            container.scrollTop = container.scrollHeight;
        }

    }, [messages]);

    const sendMessage = async () => {

        if (message.trim() === "") return;

        const randomAvatar =
            avatars[Math.floor(Math.random() * avatars.length)];

        await push(ref(db, "rooms/library-lounge/messages"), {

            text: message,

            user: `user${Math.floor(Math.random() * 999)}`,

            avatar: randomAvatar,

            time: new Date().toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
            }),

            createdAt: Date.now(),

        });

        setMessage("");

    };

    const renderTab = () => {

        switch (activeTab) {

            case "chat":

                return (

                    <div className="chat-view">

                        <div className="messages-chat">

                            <div className="mes">

                                <div className="msg-card">

                                    {
                                        messages.map((msg) => (

                                            <div
                                                className="user-msg"
                                                key={msg.id}
                                            >

                                                <div className="pfp-user">

                                                    <img
                                                        src={msg.avatar}
                                                        alt=""
                                                        className="pfp-img"
                                                    />

                                                </div>

                                                <div className="msg-bub">

                                                    <div className="name-time">

                                                        <div className="name-user">
                                                            {msg.user}
                                                        </div>

                                                        <div className="time">
                                                            {msg.time}
                                                        </div>

                                                    </div>

                                                    <div className="msg-bubble">
                                                        {msg.text}
                                                    </div>

                                                </div>

                                            </div>

                                        ))
                                    }

                                </div>

                            </div>

                        </div>

                        <div className="chat-sec">

                            <div className="chat-bar">

                                <input
                                    type="text"
                                    className="msg-bar"
                                    placeholder="Type a message..."
                                    value={message}
                                    onChange={(e) =>
                                        setMessage(e.target.value)
                                    }
                                    onKeyDown={(e) =>
                                        e.key === "Enter" && sendMessage()
                                    }
                                />

                            </div>

                            <div
                                className="send"
                                onClick={sendMessage}
                            >
                                <Send size={18} />
                            </div>

                        </div>

                    </div>

                );

            case "notes":

                return (
                    <div className="notes-view">
                        📝 Notes UI
                    </div>
                );

            case "tasks":

                return (
                    <div className="tasks-view">
                        ✅ Tasks UI
                    </div>
                );

            default:
                return null;
        }
    };

    return (

        <div
            className="chatcomp"
            style={{
                top: `${top}px`,
                bottom: "6px",
            }}
        >

            <div
                className="resizer-top"
                onMouseDown={startResize}
            />

            <div className="content">

                <div className="top-bar">

                    <div
                        className="underline"
                        ref={underlineRef}
                    ></div>

                    <div
                        ref={(el) =>
                            (tabsRef.current["chat"] = el)
                        }
                        className="chat-btn"
                        onClick={() => setActiveTab("chat")}
                    >
                        Chat
                    </div>

                    <div
                        ref={(el) =>
                            (tabsRef.current["notes"] = el)
                        }
                        className="notes-btn"
                        onClick={() => setActiveTab("notes")}
                    >
                        Notes
                    </div>

                    <div
                        ref={(el) =>
                            (tabsRef.current["tasks"] = el)
                        }
                        className="tasks-btn"
                        onClick={() => setActiveTab("tasks")}
                    >
                        Tasks
                    </div>

                </div>

                <div className="all-content">
                    {renderTab()}
                </div>

            </div>

        </div>

    );
};

export default ChatComp;