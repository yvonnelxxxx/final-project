//Character Display section - Daria Iurova
//about this section : API is from Dicebear.com. Website has a cat API where cats are
//already animated and slightly move when displayed
//This section is for the display of said API images on our website using component and react-hooks
import {useEffect, useState} from "react"; //import hooks used
import styled from "styled-components"; //import for styling
import CharacterImage from "./characterImage.tsx"; //import for use of image
import type {Character} from "./characterType.ts"; //import for data type
//styling section
//style character section
const CharDiv = styled.div`
    display: flex; //for display moving
    background-color: #FDF5E6; //cream color
    border: 3px dashed lightslategrey; //grey border
    text-align: center; //align everything in middle
    flex-direction: column; //vertically
    border-radius: 25px; //for curved angles
    align-items: center; //align to center
    justify-content: center; //center items
    margin: 30% auto; //add spacing 
    width: fit-content; //for better more aesthetic fit- automatically fits content size so no extra space
`
//style words (font, color, etc)
//did different section for organization
const WordDiv = styled.div`
    color: lightslategrey; //color
    font-weight: bold; //make bold
    font-size: calc(2px + 2vw); //custom font size (using calc like in lecture)
    font-family: Papyrus, Copperplate, fantasy; //font type + backups if main not available
`

//make component for displaying cats :)
export default function CharacterDisplay(props: {images: number}) {
    //use useState to store character information
    //character= stores current info
    //setCharacter = updates information
    //useState<Character> = specifies data type
    //image ""= starts with empty string
    const [character, setCharacter] = useState<Character>({image: ""});
    useEffect(() => { //create effect for cat image fetching with useEffect
        async function fetchImages() { //functions to retrieve image from API
            //send request to website (Dicebear API) to get cat images - cats are already animated in api
            const res = await fetch(`https://api.dicebear.com/11.x/cats/svg?seed=${props.images}&animation=true`);
            setCharacter({image: res.url}); //update character state by updating and storing image URL from website
        }
        fetchImages() //fetch image function call
            //section for console success confirmation/ error
            .then (() => console.log ("Data fetched successfully from API.")) //if successful
            .catch((e: Error) => console.log ("Data fetched failed from API." + e)); //if error occurred
    }, [props.images]);
//return section (what is seen by user) - add cat image in middle and cute labels for above and below cat
    return (
        <CharDiv>
            <WordDiv>
                <h4> ♡ Your Study companion for this session ♡ </h4>
                <h3> Study Cat ♡ ₍^. .^₎⟆ *MEOW* </h3>
                <CharacterImage data={character} />
                <p> Lets be productive during out time together! ฅ^•ﻌ•^ฅ </p>
                <p> ☕︎ Study with me ♡ </p>
            </WordDiv>
        </CharDiv>
    )

}