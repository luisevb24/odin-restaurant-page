import "./styles.css";
import { loadHome } from "./loadHome";
import { loadMenu } from "./loadMenu";
import { loadContact } from "./loadContact";

loadHome();


const homeButton = document.querySelector('#home');
const menuButton = document.querySelector('#menu');
const contactButton = document.querySelector('#contact');



function deleteClasses() {
    const buttons = [homeButton, menuButton, contactButton];
    buttons.forEach((button) => {
        button.className = '';
    })
}

function eraseDOM() {
    const contentDiv = document.querySelector('#content');
    contentDiv.innerHTML = '';
}

homeButton.addEventListener('click', () => {
    eraseDOM();
    loadHome();
    deleteClasses();
    homeButton.className = "selected"
})
menuButton.addEventListener('click', () => {
    eraseDOM();
    loadMenu();
    deleteClasses();
    menuButton.className = "selected"
})
contactButton.addEventListener('click', () => {
    eraseDOM();
    loadContact();
    deleteClasses();
    contactButton.className = "selected"
})