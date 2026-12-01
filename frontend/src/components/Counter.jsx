import { useState, useEffect } from "react";
import { Button } from "./ui/button";

function Counter() {
    const [count, setcount] = useState(0);

    function increase() {
        setcount(count + 1);
    }

    function decrease() {
        if (count > 0) {
            setcount(count - 1);
        }
    }

    useEffect(() => {
        console.log("count updated");
    }, [count]);

    return (
        <>
            <h3>Counter app</h3>
            <p>{count}</p>
            <Button onClick={increase}>Increase</Button>
            <Button onClick={decrease}>Decrease</Button>
        </>
    );
}

export default Counter;