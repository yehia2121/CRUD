// CRUD ===> create^ | retreve^ | update^ | delete^ | search^ | regex^
var productName = document.getElementById('productName');
var productPrice = document.getElementById('productPrice');
var productCategory = document.getElementById('productCategory');
var productDescription = document.getElementById('productDescription');
var productImage = document.getElementById('productImage');
var btnAdd = document.getElementById('btnAdd')
var btnupdate = document.getElementById('btnupdate')
var row = document.getElementById('row');
var products = [];
var productIndex;

if (localStorage.getItem('productsDB')) {
    products = JSON.parse(localStorage.getItem('productsDB'))
    for (let i = 0; i < products.length; i++) {
        preDisplay(products)
        display()
    }

}

function addproduct() {
    if (validation(productName) & validation(productPrice) & validation(productCategory) & validation(productDescription) & validation(productImage)) {
        var product = {
            pName: productName.value,
            price: productPrice.value,
            category: productCategory.value,
            desc: productDescription.value,
            pImage: productImage.files[0]?.name
        }

        products.push(product)
        localStorage.setItem('productsDB', JSON.stringify(products))
        preDisplay(products)
        display()
        clearInpunts()
    }
}

function clearInpunts() {
    productName.value = '';
    productPrice.value = '';
    productCategory.value = '';
    productDescription.value = '';
}

function preDisplay(value) {

    for (let i = 0; i < value.length; i++) {
        var divCol = document.createElement('div')
        divCol.classList.add(['col-12'], ['col-md-4'], ['col-lg-4'], ['p-3'], ['col-sm-12'])

        let divProduct = document.createElement('div')
        divProduct.classList.add(['product'], ['bg-light'], ['p-3'], ['rounded'], ['rounded-2'])

        divCol.append(divProduct)

        let divProductImge = document.createElement('div')
        divProductImge.classList.add('product-image')

        divProduct.append(divProductImge)

        let proImage = document.createElement('img')
        proImage.classList.add(['w-50'], ['m-auto'], ['d-block'])
        proImage.setAttribute('src', `./images/Products/${value[i].pImage}`)

        divProductImge.append(proImage)

        let proBody = document.createElement('div')
        proBody.classList.add('product-body')

        let nameHead = document.createElement('h2')
        nameHead.textContent = `Name: ${value[i].pName}`

        let priceHead = document.createElement('h2')
        priceHead.textContent = `Price: ${value[i].price}`

        let categoryHead = document.createElement('h3')
        categoryHead.textContent = `Category: ${value[i].category}`

        let descHead = document.createElement('p')
        descHead.textContent = `Description: ${value[i].desc}`

        proBody.append(nameHead, priceHead, categoryHead, descHead)
        divProduct.append(proBody)

    }

    return divCol;

}

function display() {
    let myelement = preDisplay(products)

    row.append(myelement)
}

function deleteProduct(num) {
    products.splice(num, 1)
    localStorage.setItem('productsDB', JSON.stringify(products))
    preDisplay(products)
    display()
}

function setToUpdate(num) {
    productIndex = num

    productName.value = products[num].pName
    productPrice.value = products[num].price
    productCategory.value = products[num].category
    productDescription.value = products[num].desc

    btnAdd.classList.add('d-none')
    btnupdate.classList.remove('d-none')
}

function UpdateProduct() {
    products[productIndex].pName = productName.value;
    products[productIndex].price = productPrice.value;
    products[productIndex].category = productCategory.value;
    products[productIndex].desc = productDescription.value;

    if (productImage.files[0]?.name) {
        products[productIndex].pImage = productImage.files[0].name
    }

    localStorage.setItem('productsDB', JSON.stringify(products))
    preDisplay(products)
    display()
    clearInpunts()

    btnupdate.classList.add('d-none')
    btnAdd.classList.remove('d-none')
}

function search(key) {
    var result = [];
    for (let i = 0; i < products.length; i++) {
        if (products[i].pName.toLowerCase().includes(key.toLowerCase().trim())) {
            result.push(products[i])
        }
        preDisplay(result)
        display()
    }
}

function validation(element) {
    var regex = {
        productName: /^[A-Za-z]+(?:\s+[A-Za-z]+)*\s+[A-Za-z0-9\-+]+$/,
        productPrice: /^(100000|[1-9][0-9]{3,4})$/,
        productCategory: /^(tv|mobile|screens|laptop|electronic)$/i,
        productDescription: /^.{1,100}$/,
        productImage: /.{1,10}\.(jpg|jpeg|png|webp|svg)/
    }

    if (regex[element.id].test(element.value)) {
        element.classList.remove('is-invalid')
        element.classList.add('is-valid')
        element.nextElementSibling.classList.add('d-none')
        return true
    } else {
        element.classList.remove('is-valid')
        element.classList.add('is-invalid')
        element.nextElementSibling.classList.remove('d-none')
        return false
    }
}