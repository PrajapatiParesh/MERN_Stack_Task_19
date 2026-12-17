const services = [
    {   id: 1, name: "Essence Mascara Lash Princess", image: "https://cdn.dummyjson.com/product-images/beauty/essence-mascara-lash-princess/1.webp", price: 9.99 },
    {   id: 2, name: "Eyeshadow Palette with Mirror", image: "https://cdn.dummyjson.com/product-images/beauty/eyeshadow-palette-with-mirror/1.webp",price: 19.99 },
    {   id: 3, name: "Powder Canister", image: "https://cdn.dummyjson.com/product-images/beauty/powder-canister/1.webp", price: 14.99 },
    {   id: 4, name: "Red Lipstick", image: "https://cdn.dummyjson.com/product-images/beauty/red-lipstick/1.webp", price: 12.99 },
    {   id: 5, name: "Red Nail Polish", image: "https://cdn.dummyjson.com/product-images/beauty/red-nail-polish/1.webp", price: 8.99 },
    {   id: 6, name: "Calvin Klein CK One", image: "https://cdn.dummyjson.com/product-images/fragrances/calvin-klein-ck-one/1.webp", price: 49.99 },
    {   id: 7, name: "Chanel Coco Noir Eau De", image: "https://cdn.dummyjson.com/product-images/fragrances/chanel-coco-noir-eau-de/1.webp", price: 129.99 },
    {   id: 8, name: "Dior J'adore", image: "https://cdn.dummyjson.com/product-images/fragrances/dior-j'adore/1.webp", price: 89.99 },
    {   id: 9, name: "Dolce Shine Eau de", image: "https://cdn.dummyjson.com/product-images/fragrances/dolce-shine-eau-de/1.webp", price: 69.99 },
    {   id: 10, name: "Gucci Bloom Eau de", image: "https://cdn.dummyjson.com/product-images/fragrances/gucci-bloom-eau-de/1.webp", price: 79.99 },
    {   id: 11, name: "Annibale Colombo Bed", image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-bed/1.webp", price: 1899.99 },
    {   id: 12, name: "Annibale Colombo Sofa", image: "https://cdn.dummyjson.com/product-images/furniture/annibale-colombo-sofa/1.webp", price: 2499.99 },
    {   id: 13, name: "Bedside Table African Cherry", image: "https://cdn.dummyjson.com/product-images/furniture/bedside-table-african-cherry/1.webp", price: 299.99 },
    {   id: 14, name: "Knoll Saarinen Executive Conference Chair", image: "https://cdn.dummyjson.com/product-images/furniture/knoll-saarinen-executive-conference-chair/1.webp", price: 499.99 },
    {   id: 15, name: "Wooden Bathroom Sink With Mirror", image: "https://cdn.dummyjson.com/product-images/furniture/wooden-bathroom-sink-with-mirror/1.webp", price: 799.99 },
    {   id: 16, name: "Apple", image: "https://cdn.dummyjson.com/product-images/groceries/apple/1.webp", price: 1.99 },
    {   id: 17, name: "Beef Steak", image: "https://cdn.dummyjson.com/product-images/groceries/beef-steak/1.webp", price: 12.99 },
    {   id: 18, name: "Cat Food", image: "https://cdn.dummyjson.com/product-images/groceries/cat-food/1.webp", price: 8.99 },
    {   id: 19, name: "Cooking Oil", image: "https://cdn.dummyjson.com/product-images/groceries/cooking-oil/1.webp", price: 4.99 },
    {   id: 20, name: "Cucumber", image: "https://cdn.dummyjson.com/product-images/groceries/cucumber/1.webp", price: 1.49 }
]

let cartProducts = [];

goToNextItem(0);

const frmBooking = document.getElementById("frmBooking");
const btnBookNow = document.getElementById("bookNow");
const thankyouGreet = document.getElementById("msgThankyou");
const warning = document.getElementById("msgWarning");

btnBookNow.addEventListener("click", ()=>{    
    if(cartProducts.length === 0){
        thankyouGreet.style.display = "none";
        warning.style.display = "block";
    }
    else if(cartProducts.length > 0 && frmBooking.checkValidity()){
        warning.style.display = "none";
        thankyouGreet.style.display = "block";
    }
});

const menuIcon = document.getElementById("hamburgerIcon");
const menu = document.getElementById("hamburgerMenu");

menuIcon.addEventListener("click", ()=>{
    menu.style.display = menu.style.display === "block" ? "none" : "block";
});

function goToNextItem(itemId){

    if(Number(itemId) === services.length)
        itemId = 0;

    const divRight = document.getElementById("secRight");
    const nextItemId = Number(itemId) + 1;
    
    const item = services.find((item) => item.id === Number(nextItemId))
    const rightContent = `  <p class="rightHeading">Browse Our Services</p>
                            <p class="rightDescription">Click on the add to cart button the services to your cart or press skip</p>
                            <hr>
                            <div class="divServiceImage">
                                <img class="imgService" src=${item.image} alt="${item.name}">
                            </div>
                            <div class="serviceNamePrice">
                                <p class="serviceName">${item.name}</p>
                                <p class="price">₹ ${item.price}</p>
                            </div>
                            <div class="skipAddItem">
                                <button class="btnSkipItem" id="${item.id}" onclick="goToNextItem(${item.id})">Skip Item ⊝</button>
                                <button class="btnAddItem" id="${item.id}" onclick="addItemToCart(${item.id})">Add Item ⊕</button>
                            </div>
                            <div class="rightFooterText">
                                <p>ⓘ Add the Items to the cart and book now</p>
                            </div>`;
    divRight.innerHTML = rightContent;                            

}

function addItemToCart(itemId){
    const item = services.find((item) => item.id === Number(itemId))
    cartProducts.push(item);
    btnBookNow.style.opacity = 1;
    thankyouGreet.style.display = "none";
    warning.style.display = "none";


    const totalAmount = cartProducts.reduce((previous, current) => { 
                          return  previous + current.price;
                    }, 0);
    
    const divCartItems = document.getElementById("divItems");

    const cartItems = cartProducts.length === 0 ? `
                        <tr class="rowNoItems">
                            <td colspan="3">
                                <img class="imgInfo" src="https://img.icons8.com/ios7/512/info--v2.png" alt="Info Image">
                                <p class="lblNoItems">No Items Added</p>
                                <p class="lblAddItemsDesc">Add items to the cart from service bar</p>
                            </td>
                        </tr>` : 
                        cartProducts.map((item, index) => {
                    return `
                        <tr class="rowItems">
                            <td>${index + 1}</td>
                            <td>${item.name}</td>
                            <td>₹ ${item.price}</td>
                        </tr>`;
    });


    const finalContent = `<table class="tblServiceItems">
                    <caption class="rowAddedItems">Added Items</caption>
                    <thead>
                        <tr class="rowHeadings">
                            <th>S.No</th>
                            <th>Service Name</th>
                            <th>Price</th>
                        </tr>
                    </thead>
                    <tbody>` + cartItems.join("") + `
                    </tbody>
                </table>
                <div class="divPriceDetails">
                    <p>Total Amount</p>
                    <p>₹ ${totalAmount.toFixed(2)}</p>
                </div>`

    divCartItems.innerHTML = finalContent;
    goToNextItem(itemId);
}