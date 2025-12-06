import {useEffect, useState} from "react";


export const useThrottleWithTimer = (): [number, React.Dispatch<React.SetStateAction<number>>] => {
    const [throttle, setThrottle] = useState<number>(0);

    useEffect(() => {
        if (throttle <= 0) return;

        const timer = setInterval(() => {
            setThrottle((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [throttle]);

    return [throttle, setThrottle]
}