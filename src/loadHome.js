export function loadHome() {
    const contentDiv = document.querySelector('#content');

    const restaurantImg = document.createElement('img');
    restaurantImg.src = "https://5pfw99y4.cdn.imgeng.in/place/2821/gallery/sonora-grill-plaza-cibeles-resenas-reservas-menu-y-mas-2.jpg?imgeng=/w_490/f_webp/cmpr_30/width=680/height=680/quality=30";
    restaurantImg.alt = "Restaurante Sonora Grill";
    restaurantImg.className = "img";

    const headLine = document.createElement('h1');
    headLine.textContent = "Sonora Grill Plaza Cibeles";
    headLine.className = "headLine";

    const restaurantText = document.createElement('p');
    restaurantText.textContent = "Sonora Grill Cibeles, ubicado estratégicamente en Plaza Cibeles, es más que un restaurante: es un viaje por lo mejor de la parrilla mexicana. La esencia de este lugar radica en su espectacular terraza y un concepto que fusiona tradición y modernidad. Al cruzar sus puertas, te encontrarás con una bienvenida cálida, cortesía de sus tradicionales frijoles maneados, iniciando así una experiencia culinaria inolvidable."
    restaurantText.className = "restaurantP";

    contentDiv.append(headLine, restaurantImg, restaurantText);
}