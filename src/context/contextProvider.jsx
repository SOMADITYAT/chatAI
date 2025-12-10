import AppContext from "./context";
import { runGemini } from "../config/gemini";
import { useState } from "react";

const ContextProvider = ({ children }) => {

    const [input, setInput] = useState("");
    const [recentPrompt, setRecentPrompt] = useState("");
    const [prevPrompts, setPrevPrompts] = useState([]);
    const [showResult, setShowresult] = useState(false);
    const [loading, setLoading] = useState(false);
    const [resultData, setResultData] = useState("");

    

    const delayPara = (index, nextWord) => {
        setTimeout(() => {
            setResultData(prev => prev + nextWord)
        }, 75 * index)
    }

    const newChat = () => {
        setLoading(false);
    setInput("");
    // setRecentPrompt("");
    // setResultData("");
    setShowresult(false);
};


    const onSent = async (prompt) => {
        setResultData("");
        setLoading(true);
        setShowresult(true);

        let response;

        if (prompt !== undefined) {
            response = await runGemini(prompt);
            setRecentPrompt(prompt);
            setPrevPrompts(prev => prev.includes(prompt) ? prev : [...prev, prompt]);
        } else {
            response = await runGemini(input);
            setRecentPrompt(input);
            setPrevPrompts(prev => prev.includes(input) ? prev : [...prev, input]);
            response = await runGemini(input)
        }

        // FIXED: use response (NOT responses)
        let formatted = response
            .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
            .replace(/\*(.*?)\*/g, "<i>$1</i>")
            .replace(/\n/g, "<br>");

        let words = formatted.split(" ");
        words.forEach((word, index) => {
            delayPara(index, word + " ");
        });

        setLoading(false);
        setInput("");

        console.log("Gemini reply:", response);
    };

    const contextValue = {
        prevPrompts,
        setPrevPrompts,
        resultData,
        setResultData,
        showResult,
        onSent,
        recentPrompt,
        setRecentPrompt,
        loading,
        input,
        setInput,
        newChat,
    };

    return (
        <AppContext.Provider value={contextValue}>
            {children}
        </AppContext.Provider>
    );
};

export default ContextProvider;
