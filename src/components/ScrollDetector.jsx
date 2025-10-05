import React, { useEffect } from "react"
import { throttle } from 'lodash';


const ScrollDetector = ({ children, onScrollToBottom }) => {

    useEffect(() => {
        function handleScrollEvent() {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
                onScrollToBottom();
            }
        }

        window.addEventListener("scroll", throttle(handleScrollEvent, 1000));

        return () => {
            window.removeEventListener("scroll", throttle(handleScrollEvent, 1000));
        };
    }, []);

    return <>{children}</>
}

export default ScrollDetector