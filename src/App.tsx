import {useState, useCallback} from "react"; //import needed hooks
import Pomodoro from "./components/Pomodoro.tsx"; //for timer
import CharacterDisplay from "./components/CharacterDisplay.tsx"; //for cats showing
import Header from "./components/Header.tsx"; 
import styled from "styled-components";
import TaskList from "./components/TaskList.tsx";
//function for joining components - added consts for use - daria

//Styling for the Body. Puts everything in line - Lucca
const BodyContent = styled.main`
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 40px;
    margin-top: 2%;
    flex-wrap: wrap;
`;

// Styling for the body a smaller div on the bottom for the tasks list - Lucca
const BottomContent = styled.div`
    display: flex;
    justify-content: center;
    margin-top: 20px;
    margin-bottom: 10px;
    padding: 0 10px;
`;

export default function App() {
//for images - stores cat's image number starting at 1
    const [images, setImages] = useState(1);
//const for changing of cat between renders
    const changeImage = useCallback(() => {
        //add 1 every time new cat is added
        setImages(prevImages => prevImages + 1);
    }, []);
//return section - has all components - added const changeImage so it can be used in Pomodoro
    //added images to CharacterDisplay so it knows what cat to display - daria
    return(
        <>
            <Header/>  

            <BodyContent>
                <Pomodoro changeImage={changeImage}/>
                <CharacterDisplay images={images}/>
            </BodyContent>

            <BottomContent>
                <TaskList/>
            </BottomContent>
        </>
    )
}