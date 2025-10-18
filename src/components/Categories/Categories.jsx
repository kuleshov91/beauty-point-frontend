import Category from "../Category/Category.jsx";
import './Categories.css'
import {categories} from '../../data.js'

export default function Categories() {
    return(
        <div id="categoryContainer">
            {categories.map(category => (<Category key={category.category} {...category}/>))}
        </div>
    )
}