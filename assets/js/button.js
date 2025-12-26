console.log("BUTTON JS RUNNING");


export const relativePath = (path) => {
    location.href = path;
};

document.querySelector(`.btn`).addEventListener("click", () =>{
    relativePath(`./assets/views/for_sale.html`);
});

document.querySelector(`.btn`).addEventListener("click", () =>{
    relativePath(`./assets/views/ordered.html`);
});
