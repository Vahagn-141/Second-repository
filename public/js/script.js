let hiddenInput = document.querySelector('.modal input[name="postId"]')
let newtitle = document.querySelector(".modal input[name='newtitle']")
let newcontent = document.querySelector(".modal input[name='newcontent']")
let newauthor = document.querySelector(".modal input[name='newauthor']")

let host = 'http://localhost:3000'

let newcreated_at = document.querySelector(".modal input[name='newcreated_at']")

function createButton() {
    let createBtn = document.querySelector(".create button")
    let modal = document.querySelector(".modal")

    modal.setAttribute('data-type', 'create')

    modal.style.display = "block"

    newauthor.value = ''
    newcontent.value = ''
    newtitle.value = ''
    newcreated_at.value = ''

}

function closeButton() {
    let closeBtn = document.querySelector(".modal button")
    document.querySelector(".modal").style.display = "none"
}
function fetchProducts(searchInput = '', page = 1, allPerPage = 10) {



    const url = `${host}/post?search=${searchInput}&page=${page}&total=${allPerPage}`

    fetch(url)
        .then(result => result.json())
        .then(data => {
            renderProducts(data)
            products = data;
            paginationButtons(products)
        })


}


function paginationButtons(products) {

    let pagination = document.querySelector(".paginationContainer")

    pagination.innerHTML = ""

    for (let i = 1; i <= Math.ceil(products.total / products.limit); i++) {

        pagination.innerHTML += `
                <button ${products.page === i ? 'disabled' : ''} onclick="fetchProducts(document.querySelector('#search').value, ${i}, ${products.limit})">
                    ${i}
                </button>
            `
    }
}

function changePage(page) {

    let pagination = document.querySelector(".paginationContainer")

    let currentPage = parseInt(pagination.querySelector("button[disabled]").textContent)
    let searchInput = document.querySelector('#search').value

    if (currentPage + page > 0 && currentPage + page <= Math.ceil(products.total / products.limit)) {
        fetchProducts(searchInput, currentPage + page, products.limit)
    }
    
    

}
function renderProducts(products) {

    let productsdiv = document.querySelector(".tableProducts");

    productsdiv.innerHTML = "";

    products.data.forEach(newproduct => {

        productsdiv.innerHTML += `
            <tr>
                <td>${newproduct.id}</td>
                <td>${newproduct.title}</td>
                <td>${newproduct.content}</td>
                <td>${newproduct.author}</td>
                <td>${newproduct.created_at}</td>
                <td>
                    <button onclick="deleteProduct(${newproduct.id})">
                        Delete
                    </button>
                </td>
                <td>
                    <button onclick="editProduct(${newproduct.id})">
                        Edit
                    </button>
                </td>
            </tr>
        `;
    });
}
function deleteProduct(id) {
    fetch(`${host}/post/${id}`, {
        method: 'DELETE'
    })
        .then(result => result.json())
        .then(data => {
            renderProducts(data)
        })
}

function editProduct(id) {
    fetch(`${host}/post/${id}`, {
        method: 'GET'
    })
        .then(result => result.json())
        .then(data => {
            updateProduct(data)
        })

};

function updateProduct(data) {
    let modal = document.querySelector(".modal")

    modal.setAttribute('data-type', 'edit')

    modal.style.display = "block"

    newtitle.value = data.title
    newcontent.value = data.content
    newauthor.value = data.author
    newcreated_at.value = data.created_at
    hiddenInput.value = data.id

};

function putProducts() {
    let modal = document.querySelector(".modal")
    modal.addEventListener("submit", (e) => {
        e.preventDefault();


        if (modal.getAttribute('data-type') === 'edit') {
            fetch(`${host}/post`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title: newtitle.value,
                    content: newcontent.value,
                    author: newauthor.value,
                    created_at: newcreated_at.value,
                    id: hiddenInput.value
                })
            })
                .then(result => result.json())
                .then(data => {
                    renderProducts(data)
                })
        } else if (modal.getAttribute('data-type') === 'create') {

            fetch(`${host}/post`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title: newtitle.value,
                    content: newcontent.value,
                    author: newauthor.value,
                    created_at: newcreated_at.value,
                    id: hiddenInput.value
                })
            })
                .then(result => result.json())
                .then(data => {
                    renderProducts(data)
                })
        }
    })
}


document.querySelector('#search').addEventListener("input", (e) => {
    const search = e.target.value;
    fetch(`${host}/post?search=${search}`)
        .then(res => res.json())
        .then(data => {
            renderProducts(data)
        });
})

fetchProducts()
putProducts()