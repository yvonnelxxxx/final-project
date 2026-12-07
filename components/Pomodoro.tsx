// POMODORO TIMER CODE - Hang Nguyen

import styled from "styled-components";
import {useState, useRef, useEffect} from "react";

const StyledStartButton = styled.button`
   color: #53ae5e;
   border: none;
   border-radius: 5px;
   padding: 4%;
   margin: 1%;
   font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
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
    padding: 4%;
    margin: 1%;
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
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

const StyledDarkBlue = styled.button`
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
    color: #191970;
    border: none;
    border-radius: 5px;
    padding: 4%;
    margin: 1%;
    width: 40%; 
    cursor: pointer;

    &:hover {
        background-color: #191970;
        color: white;
    }
    
    &:active {
        background-color: black;
        color: white;
    }
`;

const StyledDiv = styled.div`
    font-size: calc(2px + 6vw);
`;

const DivTimer = styled.div`
    font-family: 'DynaPuff', 'Comic Sans MS', cursive, sans-serif;
    color: #A65D73;
    background-color: #FDF5E6;
    padding: 20px;
    width: 320px;
    border-radius: 20px;
    text-align: center;
`;

export default function Pomodoro(props: {changeImage: ()  => void; }){
    const [timeLeft, setTimeLeft] = useState(25 * 60); //initial time of 25 minutes in seconds
    const [mode, setMode] = useState("Work") //the state for when they switch between the 25 minutes and 5 minutes break
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    // useRef to keep the state of the interval intact until it is cleared; helps to store the value between renders
    // in plain js, the setInterval() function repeatedly calls a function at the specified time interval

    // HOW THE STATE WORKS FOR THE TIMER ID:
    // before clicking start, intervalRef.current is null
    // after clicking start, intervalRef.current is assign a timer ID
    // after clicking stop, intervalRef.current is null

    //function to start the timer
    function startTimer(){
        //the if condition code below make sure the client doesn't click start multiple time and create a new interval each time
        //preventing multiple timer to be created
        if(intervalRef.current != null){
            return;
        }

        // the setInterval() function creates a timer and also assign an id with it
        // everything inside the setInterval() is change based
        intervalRef.current = setInterval(() => {
            setTimeLeft((prevTimeLeft) => {

                // referencing prevTimeLeft and not timeLeft to prevent react from using an outdated value; prevTimeLeft is the latest previous value
                // so for example, if you called prevTimeLeft - 1 twice, it will substract it twice
                // but if you do timeLeft - 1 twice, it uses the same value for timeLeft twice so it only substract it once

                if(prevTimeLeft <= 1){ //<= 1 to ensure it stops at exactly 00:00

                    // the code below runs once the timer hits 0
                    clearInterval(intervalRef.current ?? undefined)
                    intervalRef.current = null
                    return 0
                }
                return prevTimeLeft - 1}); // setTimeLeft() will update the time and substract one second each time
        }, 1000); // 1000 here is in millisecond, so it's actually every second
    }

    function stopTimer(){
        clearInterval(intervalRef.current ?? undefined); //stop the interval with the specific interval id stores in intervalRef
        intervalRef.current = null; //to preset it back so when we start the timer, the if condition is bypass
    }

    //switching between modes
    function changeMode(newMode: string){
        stopTimer();
        setMode(newMode);
        if (newMode === "Work"){
            setTimeLeft(25*60)
        }
        else {
            setTimeLeft(5*60)
        }
    }

    //clearing the interval
    useEffect(() => {
        return () => {clearInterval(intervalRef.current ?? undefined)};
    }, []);

// Daria's added section for image changing - cat changes when timer ends
//main purpose: added so that cat changes automatically when timer reaches 0 to new image and user can start new session with new random cat
//get change image from App.tsx (add const)
//use useEffect hook to check status and when it reaches 0
const changeImage = props.changeImage; useEffect(() => {
    //make if statement loop for when timer == 0
    if (timeLeft === 0) {  //if timer ended
        changeImage(); //change image to next in api
        }
    }, [timeLeft, changeImage]); //rerun if changes occur


    return(
        <DivTimer>
            <h1>Pomodoro Timer</h1>
            <p>{mode} mode</p>
            <StyledDarkBlue onClick={() => changeMode("Work")}>Work (25 min)</StyledDarkBlue>
            <StyledDarkBlue onClick={() => changeMode("Rest")}>Rest (5 min)</StyledDarkBlue>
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
