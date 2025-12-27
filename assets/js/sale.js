import {forSaleBooks} from "./array_books.js";

const container = document.querySelector(`.for-sale-Container`);

export const sale = (forSaleBooks) =>{
    
    let HTMLcontent = "";

    for(let bookSale of forSaleBooks){

        let categoryText = "";
        let categoryColor = "";

        if (bookSale.childrensBook === true) {
            categoryText = "Category: Children";
            categoryColor = "green";
        } else {
            categoryText = "Category: Adult";
            categoryColor = "orange";
        };


        HTMLcontent += 
                        `<div class="bookCard">
                            <h3>Title Book: ${bookSale.name}</h3>
                            <p>Author: ${bookSale.author}</p>
                            <p>Publication Year: ${bookSale.year}</p>
                            <img src="${bookSale.src}" alt="Image book ${bookSale.name}">
                            <p>Description: ${bookSale.description}</p>
                            <p>Cost: ${bookSale.cost}</p>
                            <p style="color:${categoryColor}; font-weight:bold;">${categoryText}</p>   
                            
                        </div>`

    }
    container.innerHTML = HTMLcontent;
    
    
};

sale(forSaleBooks);