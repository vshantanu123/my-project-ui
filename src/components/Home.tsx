import {useRef, useState} from 'react'
import '../assets/css/home.css'
import {askService} from "../services/ask-service.ts";
// import ReactMarkdown from 'react-markdown';
// import remarkGfm from "remark-gfm";

interface Message {
    id: string;
    role: "user" | "system";
    content: string;
}

function Home() {
    const [userInput, setUserInput] = useState<string>('')
    const [messages, setMessages] = useState<Message[]>([])
    const [loading, setLoading] = useState<boolean>(false)
    const textareaRef = useRef<HTMLTextAreaElement>(null)


    const handleClearChat = () => {
        setMessages([])
        setUserInput("")
        textareaRef.current?.focus()
    }

    const sleep = (ms: number) =>
        new Promise((resolve) => setTimeout(resolve, ms));
    //
    // async function animateChunk(
    //     chunk: any,
    //     append: (text: string) => void
    // ) {
    //     for (const ch of chunk) {
    //         append(ch);
    //         await sleep(5);
    //     }
    // }

    const handleSubmit = async () => {
        const trimmed = userInput.trim()
        if (!trimmed) return
        setLoading(true)
        const input: string[] = trimmed.split('\n')

        const userQuestion: Message =
            {
                id: Math.random().toString(),
                role: "user",
                content: trimmed
            }

        const responseMessage: Message =
            {
                id: Math.random().toString(),
                role: "system",
                content: ''
            }

        setMessages((prev) => [...prev, userQuestion, responseMessage])
        setUserInput("")
        try {
            await askService(input, async (chunk) => {
                console.log(chunk)
                setLoading(true)
                // await animateChunk(chunk, (char) => {
                setMessages(prev =>
                    prev.map((msg) =>
                        msg.id === responseMessage.id ?
                            {
                                ...msg,
                                content: msg.content + chunk
                            }
                            : msg
                    )
                )
                await sleep(10);
            });
            // });
            setLoading(false)
            textareaRef.current?.focus()
        } catch
            (err) {
            console.error(err)
        }
    }
    return (
        <div className="home-page">
            <div className="response-card">
                {messages.map((message) => (
                    <div key={message.id}>
                        <div className="response-header">
                            <span className="response-badge">{message.role}</span>
                        </div>
                        {message.role === "user" &&
                            <div className="user-message-highlight">
                                <p>{message.content}</p>
                            </div>
                        }
                        {message.role === "system" &&
                            <div key={message.id} className="response-content container-md">
                                {loading &&
                                    <div  className="spinner-grow spinner-grow-sm text-primary" role="status">
                                        <span className="visually-hidden">Loading...</span>
                                    </div>
                                }
                                {message.content.split("\n")
                                    .map((line, index) => (
                                        <p key={index} className="response-text">
                                            {line}
                                        </p>
                                    ))}
                            </div>
                        }
                    </div>
                ))
                }
                <section className="home-input-section">
                    <div className="question-card">
                        <label className="question-label" htmlFor="question-input">
                            Your question
                        </label>

                        <div className="textarea-wrapper">
                        <textarea
                            id="question-input"
                            ref={textareaRef}
                            className="question-textarea"
                            placeholder="ask one by one question about the dcuments uploaded and tools available in the app!"
                            value={userInput}
                            onChange={e => setUserInput(e.target.value)}
                            rows={5}
                        />
                            <span className="char-count">{userInput.length} chars</span>
                        </div>

                        <div className="card-footer-row">
                            <div>
                                <button
                                    className="btn-ask"
                                    onClick={handleSubmit}
                                    disabled={!userInput.trim()}
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                                         stroke="currentColor" strokeWidth="2.5"
                                         strokeLinecap="round" strokeLinejoin="round">
                                        <line x1="22" y1="2" x2="11" y2="13"/>
                                        <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                                    </svg>
                                    Ask
                                </button>
                            </div>
                            {messages.length > 0 && !loading &&
                                <div className="card-footer-row">
                                    <button className="btn btn-danger"
                                            onClick={() => handleClearChat()}
                                    >
                                        Clear Chat
                                    </button>
                                </div>
                            }
                        </div>
                    </div>
                </section>
            </div>
        </div>
    )
}

export default Home
