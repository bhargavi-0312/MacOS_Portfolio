import { useState } from "react";
import { ArrowUpRight, Bot, Search, Send, Sparkles } from "lucide-react";
import { locations, techStack } from "#constants/index.js";
import WindowWrapper from "#constants/hoc/WindowWrapper.jsx";
import { WindowControls } from "#components/index.js";
import useWindowStore from "#store/window.js";

const suggestedQuestions = [
    "What projects has Bhargavi built?",
    "What technologies does she use?",
    "How can I get in touch?",
];

const createAnswer = (question) => {
    const normalized = question.toLowerCase();
    const projects = locations.work.children;
    const skills = techStack.flatMap(({ items }) => items);

    if (/skill|stack|technology|tech/.test(normalized)) {
        return `Bhargavi's portfolio lists ${skills.join(", ")} across frontend, mobile, styling, backend, databases, and developer tools.`;
    }

    if (/contact|email|reach|linkedin/.test(normalized)) {
        return "You can reach Bhargavi at akulabhargavi03@gmail.com, or connect through LinkedIn from the Contact app.";
    }

    if (/about|who|bhargavi/.test(normalized)) {
        return "Bhargavi is a developer who enjoys building polished, interactive web experiences. Open the About me folder in Portfolio to learn more.";
    }

    if (/project|work|built|portfolio/.test(normalized)) {
        return `The Portfolio includes ${projects.map(({ name }) => name).join(", ")}. Open Portfolio from the Dock to explore each project and its files.`;
    }

    const searchable = [
        ...projects.map(({ name }) => ({ title: name, text: name })),
        ...techStack.flatMap(({ category, items }) =>
            items.map((item) => ({ title: item, text: `${category} ${item}` })),
        ),
        { title: "Contact", text: "email contact linkedin" },
        { title: "About Bhargavi", text: "about developer" },
    ];
    const terms = normalized.split(/\s+/).filter((term) => term.length > 2);
    const matches = searchable
        .filter(({ text }) => terms.some((term) => text.toLowerCase().includes(term)))
        .slice(0, 4)
        .map(({ title }) => title);

    return matches.length
        ? `I found these portfolio matches: ${matches.join(", ")}. Try asking about projects, skills, or contact details for more context.`
        : "I can help you explore Bhargavi's projects, skills, background, or contact details. Try one of the suggested questions.";
};

const Assistant = () => {
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            text: "Hi! I’m the portfolio guide. Ask me about Bhargavi’s projects, skills, or how to get in touch.",
        },
    ]);
    const [question, setQuestion] = useState("");
    const { openWindow } = useWindowStore();

    const ask = (value) => {
        const prompt = value.trim();
        if (!prompt) return;

        setMessages((current) => [
            ...current,
            { role: "user", text: prompt },
            { role: "assistant", text: createAnswer(prompt) },
        ]);
        setQuestion("");
    };

    return (
        <>
            <div id="window-header">
                <WindowControls target="assistant" />
                <h2>Portfolio Assistant</h2>
                <span className="assistant-status"><span /> Ready</span>
            </div>
            <section className="assistant-window" aria-label="Portfolio assistant">
                <div className="assistant-intro">
                    <div className="assistant-avatar"><Bot size={22} /></div>
                    <div>
                        <p className="eyebrow"><Sparkles size={13} /> YOUR PORTFOLIO GUIDE</p>
                        <h3>Curious about my work?</h3>
                        <p>Ask a question or search across the information on this portfolio.</p>
                    </div>
                </div>
                <div className="assistant-suggestions" aria-label="Suggested questions">
                    {suggestedQuestions.map((suggestion) => (
                        <button key={suggestion} type="button" onClick={() => ask(suggestion)}>
                            {suggestion}
                        </button>
                    ))}
                </div>
                <div className="assistant-messages" aria-live="polite" aria-relevant="additions">
                    {messages.map((message, index) => (
                        <article key={`${message.role}-${index}`} className={`assistant-message ${message.role}`}>
                            {message.role === "assistant" && <Bot size={16} aria-hidden="true" />}
                            <p>{message.text}</p>
                        </article>
                    ))}
                </div>
                <form
                    className="assistant-composer"
                    onSubmit={(event) => {
                        event.preventDefault();
                        ask(question);
                    }}
                >
                    <label className="sr-only" htmlFor="assistant-question">Ask about this portfolio</label>
                    <Search size={17} aria-hidden="true" />
                    <input
                        id="assistant-question"
                        value={question}
                        onChange={(event) => setQuestion(event.target.value)}
                        placeholder="Ask about projects, skills..."
                    />
                    <button type="submit" aria-label="Send question" disabled={!question.trim()}>
                        <Send size={16} />
                    </button>
                </form>
                <div className="assistant-footer">
                    <span>Answers are based on portfolio content; no external AI service is connected.</span>
                    <button type="button" onClick={() => openWindow("finder")}>
                        Explore projects <ArrowUpRight size={13} />
                    </button>
                </div>
            </section>
        </>
    );
};

export default WindowWrapper(Assistant, "assistant");
