console.log("BUTTON JS RUNNING");


export const relativePath = (path) => {
    location.href = path;
};

document.querySelector(`.see-sale-books`).addEventListener("click", () =>{
    relativePath(`./assets/views/for_sale.html`);
});

document.querySelector(`.see-ordered-books`).addEventListener("click", () =>{
    relativePath(`./assets/views/ordered.html`);
});
