//section for displaying and styling cat images - any animation styling is in here - Daria Iurova
//imports
import styled from 'styled-components';//for styling
import type {Character} from "./CharacterType.ts"; //for use of images
//styling section
const StyledImage = styled.img`
    width: 150px; //original size of cat image is 150px
    transition: 0.5s; //for when user hovers over image- smooth expansion
    
    &:hover { //for hovering animation when user hovers over the cat image
        width: 250px; //image expands from 150 px to 250 px
    }
`
//set up component for all things we plan to do with the image of the cats
export default function CharacterImage(props: {data: Character}) {
//return section for what is output
    return (
        <StyledImage //add tag for styling (hovering mouse expansion animation)
            //use cat image URL received through props - if empty then only assign image source when URL is not empty
            src={props.data.image === "" ? undefined : props.data.image} alt="Cute cat pictures for studying" //include alt for user-friendly code
        />
    );
}