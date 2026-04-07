// import { useState } from "react";
// import axios from "axios";

// function Chatbot() {
//     const [message, setMessage] = useState("");
//     const [chat, setChat] = useState([]);

//     const sendMessage = async () => {
//         if (!message.trim()) return;

//         const userMessage = message;

//         // Add user message
//         const newChat = [...chat, { sender: "user", text: userMessage }];
//         setChat(newChat);
//         setMessage("");

//         try {
//             const response = await axios.get(
//                 "http://127.0.0.1:8000/api/chatbot/multilingual/",
//                 {
//                     params: {
//                         query: userMessage,
//                     },
//                 }
//             );

//             const botReplies = response.data.response;

//             if (Array.isArray(botReplies) && botReplies.length > 0) {
//                 const formattedReplies = botReplies.map((item, index) => ({
//                     sender: "bot",
//                     text:
//                         `${index + 1}. ${item.title}\n` +
//                         item.content.replace(/<[^>]*>?/gm, ""),
//                 }));

//                 setChat([...newChat, ...formattedReplies]);
//             } else {
//                 setChat([
//                     ...newChat,
//                     { sender: "bot", text: "No response found." },
//                 ]);
//             }

//         } catch (error) {
//             console.error("API Error:", error);
//             setChat([
//                 ...newChat,
//                 { sender: "bot", text: "Error connecting to server." },
//             ]);
//         }
//     };

//     return (
//         <div style={styles.container}>
//             <h2>AI Helpdesk Chatbot</h2>

//             <div style={styles.chatBox}>
//                 {chat.map((msg, index) => (
//                     <div
//                         key={index}
//                         style={{
//                             ...styles.message,
//                             alignSelf:
//                                 msg.sender === "user"
//                                     ? "flex-end"
//                                     : "flex-start",
//                             backgroundColor:
//                                 msg.sender === "user"
//                                     ? "#4CAF50"
//                                     : "#e0e0e0",
//                             color:
//                                 msg.sender === "user"
//                                     ? "white"
//                                     : "black",
//                             whiteSpace: "pre-line",
//                         }}
//                     >
//                         {msg.text}
//                     </div>
//                 ))}
//             </div>

//             <div style={styles.inputContainer}>
//                 <input
//                     type="text"
//                     value={message}
//                     placeholder="Type your question..."
//                     onChange={(e) => setMessage(e.target.value)}
//                     onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                     style={styles.input}
//                 />
//                 <button onClick={sendMessage} style={styles.button}>
//                     Send
//                 </button>
//             </div>
//         </div>
//     );
// }

// const styles = {
//     container: {
//         width: "450px",
//         margin: "50px auto",
//         textAlign: "center",
//         fontFamily: "Arial",
//     },
//     chatBox: {
//         border: "1px solid #ccc",
//         height: "450px",
//         overflowY: "auto",
//         padding: "10px",
//         display: "flex",
//         flexDirection: "column",
//         gap: "10px",
//         backgroundColor: "#f9f9f9",
//     },
//     message: {
//         padding: "10px",
//         borderRadius: "10px",
//         maxWidth: "75%",
//         fontSize: "14px",
//     },
//     inputContainer: {
//         marginTop: "10px",
//         display: "flex",
//     },
//     input: {
//         flex: 1,
//         padding: "10px",
//         fontSize: "14px",
//     },
//     button: {
//         padding: "10px 15px",
//         backgroundColor: "#4CAF50",
//         color: "white",
//         border: "none",
//         cursor: "pointer",
//     },
// };

// export default Chatbot;




// import { useState, useRef, useEffect } from "react";
// import axios from "axios";

// function Chatbot() {
//     const [message, setMessage] = useState("");
//     const [chat, setChat] = useState([]);
//     const chatEndRef = useRef(null);

//     // Auto scroll to bottom
//     useEffect(() => {
//         chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
//     }, [chat]);

//     const sendMessage = async () => {
//         if (!message.trim()) return;

//         const userMessage = message;
//         const newChat = [...chat, { sender: "user", text: userMessage }];
//         setChat(newChat);
//         setMessage("");

//         try {
//             const response = await axios.get(
//                 "http://127.0.0.1:8000/api/chatbot/multilingual/",
//                 {
//                     params: { query: userMessage },
//                 }
//             );

//             const botReplies = response.data.response;

//             if (Array.isArray(botReplies) && botReplies.length > 0) {
//                 const formattedReplies = botReplies.map((item) => ({
//                     sender: "bot",
//                     text:
//                         item.title +
//                         "\n" +
//                         item.content.replace(/<[^>]*>?/gm, ""),
//                 }));

//                 setChat([...newChat, ...formattedReplies]);
//             } else {
//                 setChat([
//                     ...newChat,
//                     { sender: "bot", text: "No response found." },
//                 ]);
//             }
//         } catch (error) {
//             setChat([
//                 ...newChat,
//                 { sender: "bot", text: "Error connecting to server." },
//             ]);
//         }
//     };

//     return (
//         <div style={styles.page}>
//             <div style={styles.chatContainer}>
//                 <div style={styles.header}>AI Helpdesk</div>

//                 <div style={styles.chatBox}>
//                     {chat.map((msg, index) => (
//                         <div
//                             key={index}
//                             style={{
//                                 ...styles.message,
//                                 alignSelf:
//                                     msg.sender === "user"
//                                         ? "flex-end"
//                                         : "flex-start",
//                                 backgroundColor:
//                                     msg.sender === "user"
//                                         ? "#4CAF50"
//                                         : "#f1f1f1",
//                                 color:
//                                     msg.sender === "user"
//                                         ? "white"
//                                         : "black",
//                             }}
//                         >
//                             {msg.text}
//                         </div>
//                     ))}
//                     <div ref={chatEndRef} />
//                 </div>

//                 <div style={styles.inputContainer}>
//                     <input
//                         type="text"
//                         value={message}
//                         placeholder="Ask something..."
//                         onChange={(e) => setMessage(e.target.value)}
//                         onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//                         style={styles.input}
//                     />
//                     <button onClick={sendMessage} style={styles.button}>
//                         Send
//                     </button>
//                 </div>
//             </div>
//         </div>
//     );
// }

// const styles = {
//     page: {
//         height: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         backgroundColor: "#f4f6f8",
//         fontFamily: "Arial, sans-serif",
//     },
//     chatContainer: {
//         width: "500px",
//         height: "650px",
//         backgroundColor: "white",
//         borderRadius: "12px",
//         boxShadow: "0 8px 20px rgba(0,0,0,0.1)",
//         display: "flex",
//         flexDirection: "column",
//         overflow: "hidden",
//     },
//     header: {
//         padding: "15px",
//         backgroundColor: "#4CAF50",
//         color: "white",
//         fontWeight: "bold",
//         textAlign: "center",
//         fontSize: "18px",
//     },
//     chatBox: {
//         flex: 1,
//         padding: "15px",
//         overflowY: "auto",
//         display: "flex",
//         flexDirection: "column",
//         gap: "10px",
//         backgroundColor: "#fafafa",
//     },
//     message: {
//         padding: "10px 14px",
//         borderRadius: "15px",
//         maxWidth: "75%",
//         fontSize: "14px",
//         whiteSpace: "pre-line",
//     },
//     inputContainer: {
//         display: "flex",
//         padding: "10px",
//         borderTop: "1px solid #eee",
//         backgroundColor: "#fff",
//     },
//     input: {
//         flex: 1,
//         padding: "10px",
//         borderRadius: "8px",
//         border: "1px solid #ccc",
//         outline: "none",
//     },
//     button: {
//         marginLeft: "10px",
//         padding: "10px 16px",
//         borderRadius: "8px",
//         border: "none",
//         backgroundColor: "#4CAF50",
//         color: "white",
//         cursor: "pointer",
//     },
// };

// export default Chatbot;

import { useState, useRef, useEffect } from "react";
import axios from "axios";

function Chatbot() {
    const [message, setMessage] = useState("");
    const [chat, setChat] = useState([]);
    const chatEndRef = useRef(null);

    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [chat]);

    // Fake streaming effect (frontend only)
    const streamText = (fullText, callback) => {
        let index = 0;
        let current = "";

        const interval = setInterval(() => {
            current += fullText[index];
            callback(current);
            index++;

            if (index >= fullText.length) {
                clearInterval(interval);
            }
        }, 15); // typing speed
    };

    const sendMessage = async () => {
        if (!message.trim()) return;

        const userMessage = message;
        setChat(prev => [...prev, { sender: "user", text: userMessage }]);
        setMessage("");

        try {
            const response = await axios.get(
                "http://127.0.0.1:8000/api/chatbot/multilingual/",
                {
                    params: { query: userMessage },
                }
            );

            const botReplies = response.data.response;

            if (Array.isArray(botReplies) && botReplies.length > 0) {
                for (let item of botReplies) {

                    const cleanContent = item.content
                        ?.replace(/<[^>]*>?/gm, "") // remove HTML tags
                        ?.trim();

                    const fullText = `${item.title}\n\n${cleanContent}`;

                    // Add empty bot message first
                    setChat(prev => [...prev, { sender: "bot", text: "" }]);

                    // Stream text
                    streamText(fullText, (updatedText) => {
                        setChat(prev => {
                            const updated = [...prev];
                            updated[updated.length - 1] = {
                                sender: "bot",
                                text: updatedText
                            };
                            return updated;
                        });
                    });

                    // Add gap between solutions
                    await new Promise(res => setTimeout(res, 800));
                }
            } else {
                setChat(prev => [
                    ...prev,
                    { sender: "bot", text: "No response found." },
                ]);
            }
        } catch (error) {
            setChat(prev => [
                ...prev,
                { sender: "bot", text: "Error connecting to server." },
            ]);
        }
    };

    return (
        <div style={styles.page}>
            <div style={styles.chatContainer}>
                <div style={styles.header}>AI Helpdesk</div>

                <div style={styles.chatBox}>
                    {chat.map((msg, index) => (
                        <div
                            key={index}
                            style={{
                                ...styles.message,
                                alignSelf:
                                    msg.sender === "user"
                                        ? "flex-end"
                                        : "flex-start",
                                backgroundColor:
                                    msg.sender === "user"
                                        ? "#4CAF50"
                                        : "#ffffff",
                                color:
                                    msg.sender === "user"
                                        ? "white"
                                        : "#333",
                                boxShadow:
                                    msg.sender === "bot"
                                        ? "0 4px 10px rgba(0,0,0,0.05)"
                                        : "none",
                            }}
                        >
                            {msg.text}
                        </div>
                    ))}
                    <div ref={chatEndRef} />
                </div>

                <div style={styles.inputContainer}>
                    <input
                        type="text"
                        value={message}
                        placeholder="Ask something..."
                        onChange={(e) => setMessage(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && sendMessage()}
                        style={styles.input}
                    />
                    <button onClick={sendMessage} style={styles.button}>
                        Send
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    page: {
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(to right, #eef2f3, #ffffff)",
        fontFamily: "Segoe UI, sans-serif",
    },
    chatContainer: {
        width: "600px",
        height: "85vh",
        backgroundColor: "white",
        borderRadius: "16px",
        boxShadow: "0 15px 40px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
    },
    header: {
        padding: "18px",
        backgroundColor: "#4CAF50",
        color: "white",
        fontWeight: "600",
        textAlign: "center",
        fontSize: "18px",
        letterSpacing: "0.5px",
    },
    chatBox: {
        flex: 1,
        padding: "20px",
        overflowY: "auto",
        display: "flex",
        flexDirection: "column",
        gap: "18px", // bigger gap between solutions
        backgroundColor: "#f9fafb",
    },
    message: {
        padding: "14px 18px",
        borderRadius: "18px",
        maxWidth: "75%",
        fontSize: "14px",
        lineHeight: "1.6",
        whiteSpace: "pre-line",
    },
    inputContainer: {
        display: "flex",
        padding: "15px",
        borderTop: "1px solid #eee",
        backgroundColor: "#fff",
    },
    input: {
        flex: 1,
        padding: "12px",
        borderRadius: "10px",
        border: "1px solid #ddd",
        outline: "none",
        fontSize: "14px",
    },
    button: {
        marginLeft: "10px",
        padding: "12px 18px",
        borderRadius: "10px",
        border: "none",
        backgroundColor: "#4CAF50",
        color: "white",
        cursor: "pointer",
        fontWeight: "500",
    },
};

export default Chatbot;