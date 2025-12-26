console.log("INDEX JS RUNNING");

import {forSaleBooks, orderedBooks} from "./array_books.js";


export const displayBooks = (arrayBooks, containerHTML) =>{
    
    const container = document.querySelector(`.${containerHTML}`);

    let HTMLcontent = "";
    let count = 0;
    for(let book of arrayBooks){

        if(count < 3){

            let categoryText = "";
            let categoryColor = "";
            
            if (book.childrensBook === true) {
            categoryText = "Category: Children";
            categoryColor = "green";
            } else {
            categoryText = "Category: Adult";
            categoryColor = "orange";
            };
        
        
        
            HTMLcontent += 
            `<div class="bookCard">
                <h3>Title Book: ${book.name}</h3>
                <p>Author: ${book.author}</p>
                <p>Publication Year: ${book.year}</p>
                <img src="${book.src}" alt="Image book ${book.name}">
                <p>Description: ${book.description}</p>
                <p>Cost: ${book.cost}</p>
                <p style="color:${categoryColor}; font-weight:bold;">${categoryText}</p>   
            </div>`

            count ++;
        
        }
    }
    
    container.innerHTML = HTMLcontent;
    
}

displayBooks(forSaleBooks, "for-sale-Container");
displayBooks(orderedBooks, "ordered-Container");
