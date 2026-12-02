import {useState, useCallback} from "react"; //import needed hooks
import Pomodoro from "./components/Pomodoro.tsx"; //for timer
import Background from "./components/Background.tsx"; //for background linking
import CharacterDisplay from "./components/characterDisplay.tsx"; //for cats showing
//function for joining components - added consts for use - daria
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
            <Pomodoro changeImage={changeImage}/>
            <Background/>
            <CharacterDisplay images={images}/>
        </>
    )
}