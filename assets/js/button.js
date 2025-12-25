export const relativePath = (path) => {
    location.href = path;
};

document.querySelector(`.see-sale-books`).addEventListener(`click`, () =>{
    relativePath(`/assets/view/for_sale.html`);
});

document.querySelector(`.see-ordered-books`).addEventListener(`click`, () =>{
    relativePath(`/assets/view/ordered.html`);
});