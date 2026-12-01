import styled from "styled-components";
import {useState, useRef} from "react";


const StyledStartButton = styled.button`
   color: #53ae5e;
   border: none;
   border-radius: 5px;
   padding: 1%;
   margin: 1%;
`;


const StyledStopButton = styled.button`
   color: #d90f26;
   border: none;
   border-radius: 5px;
   padding: 1%;
   margin: 1%;
`;



export default function Pomodoro(){
    const [timeLeft, settimeLeft] = useState(1500); //initial time in seconds
    const intervalRef = useRef(null); // useRef to keep the state of the interval intact until it is cleared
    // in plain js, the setInterval() function repeatedly calls a function at the specified time interval

    function startTimer(){
        intervalRef.current = setInterval(() => {
            settimeLeft((prevTimeLeft) => {
                if(prevTimeLeft <= 0){
                    clearInterval(intervalRef.current)
                    intervalRef.current = null
                    return 0
                }
                return prevTimeLeft - 1});
        }, 1000);
    }

    function stopTimer(){
        clearInterval(intervalRef.current)
    }


    return(
        <>
            <h1>Pomodoro Timer</h1>
            <div>
                <span>{String(Math.floor(timeLeft / 60))}</span>
                <span>:</span>
                <span>{String(timeLeft % 60).padStart(2, "0")}</span>
                {/*.padStart add leading 0 so the format is better*/}
            </div>
            <StyledStartButton onClick = {startTimer}>Start</StyledStartButton>
            <StyledStopButton onClick={stopTimer}>Stop</StyledStopButton>
        </>
    )
}

