"use client";
import { useState, useEffect } from "react";

export default function Page() {
    const [num, setNum] = useState(0); // state (dynamic data) - client side only
    // reactive variable
    useEffect(() => {
        if(num == 5) alert("num is 5")
    }, [num]);

    
    // when state changes, component re-renders (reactive)
    return (
        <div>
            <div className="border p-2">Num: {num}</div>
            <button onClick={() => setNum(num + 1)} className="border p-2">Increment</button>
            <button onClick={() => setNum(num - 1)} className="border p-2">Decrement</button>
        </div>
    );
}