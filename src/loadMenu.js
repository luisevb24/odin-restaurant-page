export function loadMenu() {
    const contentDiv = document.querySelector('#content');

    function createMenuElement(name, src, description, price) {
        const div = document.createElement('div');
        div.className = "menuDiv";
        const menuName = document.createElement('h2');
        menuName.textContent = name;
        const menuPrice = document.createElement('p');
        menuPrice.textContent = price;
        menuPrice.className = "menuPrice"
        const img = document.createElement('img');
        img.src = src;
        img.alt = description
        img.className = "menuImg";
        div.append(menuName, img, menuPrice);
        contentDiv.append(div);
    }

    const headLine = document.createElement('h1');
    headLine.textContent = "Menu";
    headLine.className = "headLine";
    contentDiv.append(headLine);

    createMenuElement('Beef Steak', "https://5pfw99y4.cdn.imgeng.in/place/2821/gallery/img-20240719-wa0061.jpg?imgeng=/w_490/f_webp/cmpr_30/width=680/height=680/quality=30", 'Carne de res de la mejor calidad preparada al gusto', '$700')

    createMenuElement('Calavera Drink', "https://5pfw99y4.cdn.imgeng.in/place/2821/gallery/img-20240719-wa0071.jpg?imgeng=/w_490/f_webp/cmpr_30/width=680/height=680/quality=30", 'Bebida refrescante no alcoholica sabor toronja', '$120')

    createMenuElement('Pastel de chocolate', "https://5pfw99y4.cdn.imgeng.in/place/2821/gallery/img-20240719-wa0067.jpg?imgeng=/w_490/f_webp/cmpr_30/width=680/height=680/quality=30", "Delicioso pastelito sabor chocolate con fresa", '$100');


}