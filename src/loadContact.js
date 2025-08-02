export function loadContact() {
    const contentDiv = document.querySelector('#content');

    const restaurantImg = document.createElement('img');
    restaurantImg.src = "https://plazacibeles.mx/wp-content/uploads/2023/11/Cibeles1-1-of-41x.jpg";
    restaurantImg.alt = "Plaza Cibeles";
    restaurantImg.className = "contactImg";

    const headLine = document.createElement('h1');
    headLine.textContent = "Contactanos";
    headLine.className = "headLine";

    const restaurantText = document.createElement('p');
    restaurantText.textContent = "Numero para reservas: 462228987"
    restaurantText.className = "restaurantP";

    contentDiv.append(headLine, restaurantImg, restaurantText);
}