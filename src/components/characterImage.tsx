//section for displaying and styling cat images - any animations are in here - Daria Iurova
//imports
import styled from 'styled-components';//for styling
import type {Character} from "./characterType.ts"; //for use of images
//styling section
const StyledImage = styled.img`
    width: 150px; //original size of cat image is 150
    transition: 0.5s; //for when user hovers over image- smooth expansion
    
    &:hover { //for hovering animation when user hovers over the cat image
        width: 250px; //image expands to 250 px
    }
`
//set up component for all things we plan to do with the image of the cats
export default function CharacterImage(props: {data: Character}) {
//return section for what is output
    return (
        <StyledImage //add tag for styling
            //use source of  image to the cat image URL received through props
            src={props.data.image} alt="Cute cat pictures for studying"
        />
    );
}