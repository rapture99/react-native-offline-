
import React, { createContext, useContext, useState } from "react";

export const QuestionsContext = createContext<{
    questions: any[];
    setQuestions: (questions: any[]) => void;
}>({
    questions: [],
    setQuestions: () => { },
});

export const useQuestions = () => useContext(QuestionsContext);

export const SortedQuestionsProvider: React.FC<{
    children: React.ReactNode;
}> = ({ children }) => {
    const [questions, setQuestions] = useState<any[]>([]);

    return (
        <QuestionsContext.Provider value={{ questions, setQuestions }}>
            {children}
        </QuestionsContext.Provider>
    );
};
