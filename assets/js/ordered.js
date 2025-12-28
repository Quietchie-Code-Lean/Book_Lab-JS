import {orderedBooks} from "./array_books.js";

const container = document.querySelector(`.ordered-Container`);

export const ordered = (orderedBooks) =>{

    let HTMLcontent = "";

    for(let orBook of orderedBooks){

        let categoryText = "";
        let categoryColor = "";

        if (orBook.childrensBook === true) {
            categoryText = "Category: Children";
            categoryColor = "green";
        } else {
            categoryText = "Category: Adult";
            categoryColor = "orange";
        };

        HTMLcontent += 
                        `<div class="bookCard">
                            <h3>Title Book: ${orBook.name}</h3>
                            <p>Author: ${orBook.author}</p>
                            <p>Publication Year: ${orBook.year}</p>
                            <img src="${orBook.src}" alt="Image book ${orBook.name}">
                            <p>Description: ${orBook.description}</p>
                            <p>Cost: ${orBook.cost}</p>
                            <p style="color:${categoryColor}; font-weight:bold;">${categoryText}</p>                            
                        </div>`

    };

    container.innerHTML = HTMLcontent;
}

ordered(orderedBooks);