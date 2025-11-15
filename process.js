//Step select all products
//Log all product 

/*const main = document.querySelector('#main')


const h1 = main.firstElementChild;
console.log(h1);

const section = h1.nextElementSibling;

const article = main.firstElementChild;
console.log(article)

const product = div.children;
console.log(products)

//step 2. convert HTML Collections to array
const productArray = Array.from(product);

productArray.forEach((p) =>{
    p.addEventListener('click', () =>{
        console.log('you click me')
    })
});*/


// Step 1: Select the article that contains all product items
const article = document.querySelector('#article');

// Step 2: Select all direct children inside the article
const products = article.children;
console.log(products); // HTMLCollection

// Step 3: Convert HTMLCollection to Array
const productArray = Array.from(products);

// Step 4: Add click event listener to each product div
/*productArray.forEach(product => {
    product.addEventListener('click', () => {
        console.log('You clicked:', product.textContent.trim());
    });
});*/

// Step 4: Add click event to each product box
productArray.forEach(item => {
    item.addEventListener('click', () => {
        //step 4
        const h5 = document.createElement('h5')
        h5.innerText =p.firstElementChild
                        .firstElementChild
                        .innerText

        
        console.log('You clicked:', item.textContent.trim());
    });
});

//get cart
const cart = main
.firstElementChild
.nextElementSibling
.lastElementChild;

console.log(cart)

