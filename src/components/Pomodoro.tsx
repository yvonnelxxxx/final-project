import styled from "styled-components";
import {useState, useRef, useEffect} from "react";

const StyledStartButton = styled.button`
   color: #53ae5e;
   border: none;
   border-radius: 5px;
   padding: 1%;
   margin: 1%;
    cursor: pointer; 
    
    &:hover {
        background-color: #53ae5e;
        color: white;
    }
    
    &:active {
        background-color: #3e8246;
        color: white;
    }
`;

const StyledStopButton = styled.button`
   color: #d90f26;
   border: none;
   border-radius: 5px;
   padding: 1%;
   margin: 1%;
    cursor: pointer;

    &:hover {
        background-color: #d90f26;
        color: white;
    }
    
    &:active {
        background-color: #a30b1c;
        color: white;
    }
`;

const StyledDiv = styled.div`
    font-size: calc(2px + 8vw);
`;

const DivTimer = styled.div`
    text-align: center;
    font-size: calc(2px + 1.5vw);
`;

export default function Pomodoro(){
    const [timeLeft, settimeLeft] = useState(25 * 60); //initial time of 25 minutes in seconds
    const intervalRef = useRef(null); // useRef to keep the state of the interval intact until it is cleared
    // in plain js, the setInterval() function repeatedly calls a function at the specified time interval

    function startTimer(){
        //this code below make sure the client doesn't click start multiple time and create a new interval each time
        //preventing multiple timer to be created
        if(intervalRef.current != null){
            return;
        }
        intervalRef.current = setInterval(() => {
            settimeLeft((prevTimeLeft) => {
                if(prevTimeLeft <= 1){ //<= 1 to ensure it stops at exactly 00:00
                    clearInterval(intervalRef.current)
                    intervalRef.current = null
                    return 0
                }
                return prevTimeLeft - 1});
        }, 1000);
    }

    function stopTimer(){
        clearInterval(intervalRef.current);
        intervalRef.current = null; //to preset it back so when we start the timer, the if condition is bypass
    }

    //clearing the interval
    useEffect(() => {
        return (clearInterval(intervalRef.current));
    }, []);

    return(
        <DivTimer>
            <h1>Pomodoro Timer</h1>
            <StyledDiv>
                <span>{String(Math.floor(timeLeft / 60))}</span>
                <span>:</span>
                <span>{String(timeLeft % 60).padStart(2, "0")}</span>
                {/*.padStart add leading 0 so the format is better*/}
            </StyledDiv>
            <StyledStartButton onClick = {startTimer}>Start</StyledStartButton>
            <StyledStopButton onClick={stopTimer}>Stop</StyledStopButton>
        </DivTimer>
    )
}

