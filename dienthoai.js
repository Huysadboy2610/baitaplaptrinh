var buttons = document.querySelectorAll(".btn-cart");
var searchInput = document.getElementById("searchInput");
var cards = document.querySelectorAll(".card");

for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function () {
        var name = this.parentElement.querySelector("h3").innerText;
        alert("Đã thêm " + name + " vào giỏ hàng!");
    });
}

searchInput.addEventListener("input", function () {
    var keyword = this.value.toLowerCase();

    for (var i = 0; i < cards.length; i++) {
        var name = cards[i].querySelector("h3").innerText.toLowerCase();
        if (name.includes(keyword)) {
            cards[i].style.display = "block";
        } else {
            cards[i].style.display = "none";
        }
    }
});