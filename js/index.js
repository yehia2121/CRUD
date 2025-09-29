// // // CRUD ====> retreve^ | create^ | update | delete^ | search | validation
// var productName = document.getElementById('productName')
// var productPrice = document.getElementById('productPrice')
// var productCategory = document.getElementById('productCategory')
// var productDescription = document.getElementById('productDescription')
// var productImage = document.getElementById('productImage')
// var btnAdd = document.getElementById('btnAdd')
// var btnupdate = document.getElementById('btnupdate')
// var row = document.getElementById('row')
// var products = []
// var indexNumber

// if (localStorage.getItem('productsDB')) {
//     products = JSON.parse(localStorage.getItem('productsDB'))
//     displayProduct(products)
// }

// function addProduct() {
//     var product = {
//         pName: productName.value,
//         price: productPrice.value,
//         category: productCategory.value,
//         desc: productDescription.value,
//         pImage: productImage.files[0]?.name
//     }

//     products.unshift(product)
//     localStorage.setItem('productsDB', JSON.stringify(products))
//     clearInpunts()
//     displayProduct(products)
// }

// function clearInpunts() {
//     productName.value = '';
//     productPrice.value = '';
//     productCategory.value = '';
//     productDescription.value = '';
// }

// function displayProduct(value1) {
//     var container = '';

//     for (let i = 0; i < value1.length; i++) {
//         container += `<div class="col-12 col-sm-12 col-md-4 col-lg-4 p-3">
//                     <div class="product bg-light p-3 rounded ">
//                         <div class="product-image">
//                             <img class="w-50 m-auto d-block" src="./images/Products/${value1[i].pImage}" alt="">
//                         </div>
//                         <div class="product-body">
//                             <h2 class="h3">Name: <span>${value1[i].pName}</span></h2>
//                             <h2 class="h3">price: <span>${value1[i].price}</span></h2>
//                             <h3 class="h4">Category: <span>${value1[i].category}</span></h3>
//                             <p class="lead"><span>Description:</span>${value1[i].desc}</p>
//                             <div class="product-btns">
//                                 <button onclick="setToUpdate(${i})" class="btn btn-outline-warning my-2">UpdateProduct 💾</button>
//                                 <button onclick="deleteProduct(${i})" class="btn btn-outline-danger my-2">DeleteProduct 🚫</button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>`
//     }
//     row.innerHTML = container
// }

// function deleteProduct(value1) {
//     products.splice(value1, 1)
//     localStorage.setItem('productsDB', JSON.stringify(products))
//     displayProduct(products)
// }

// function setToUpdate(num) {
//     indexNumber = num;
//     productName.value = products[num].pName
//     productPrice.value = products[num].price
//     productCategory.value = products[num].category
//     productDescription.value = products[num].desc

//     btnAdd.classList.add('d-none')
//     btnupdate.classList.remove('d-none')
// }

// function UpdateProduct() {
//     products[indexNumber].pName = productName.value
//     products[indexNumber].price = productPrice.value
//     products[indexNumber].category = productCategory.value
//     products[indexNumber].desc = productDescription.value

//     if (productImage.value) {
//         products[indexNumber].pImage = productImage.files[0].name
//     }

//     localStorage.setItem('productsDB', JSON.stringify(products))
//     displayProduct(products)
//     clearInpunts()

//     btnupdate.classList.add('d-none')
//     btnAdd.classList.remove('d-none')
// }