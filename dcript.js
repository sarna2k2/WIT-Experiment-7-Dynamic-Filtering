// Sample list of items
let movies = [
    "Inception",
    "Interstellar",
    "The Dark Knight",
    "Avatar",
    "Avengers: Endgame",
    "Joker",
    "Tenet",
    "Dune",
    "The Matrix",
    "The Lion King"
];

let itemList = document.getElementById("itemList");
let searchBox = document.getElementById("searchBox");

// Display all items initially
function displayItems(list) {
    itemList.innerHTML = "";
    list.forEach(movie => {
        let li = document.createElement("li");
        li.textContent = movie;
        itemList.appendChild(li);
    });
}

// Filter items in real time
searchBox.addEventListener("keyup", function () {
    let text = searchBox.value.toLowerCase();

    let filtered = movies.filter(movie =>
        movie.toLowerCase().includes(text)
    );

    displayItems(filtered);
});

// Initial display
displayItems(movies);
