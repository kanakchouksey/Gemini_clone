
import { createContext } from "react";
import run from "../config/gemini";

export const Conext = createContext();

const ContextProvider = (props) => {

 const onSent = async (prompt) => {
    const response = await run(prompt);

    console.log("Final Output:", response);
};


 onSent("what os react")
    const contextValue = {
       
    };

    return (
        <Conext.Provider value={contextValue}>
            {props.children}
        </Conext.Provider>
    );
};

export default ContextProvider;
