function filterLaws() {
    const input = document.getElementById("searchInput").value.toLowerCase();
    const items = document.getElementsByClassName("law-item");

    for (let i = 0; i < items.length; i++) {
        const text = items[i].innerText.toLowerCase();
        const matchesSearch = text.includes(input);
        const matchesCategory = items[i].style.display !== "none";

        items[i].style.display = matchesSearch && matchesCategory ? "" : "none";
    }
}

function filterByCategory(category) {
    const items = document.getElementsByClassName("law-item");

    for (let i = 0; i < items.length; i++) {
        const itemCategory = items[i].getAttribute("data-category");
        items[i].style.display = (category === "All" || itemCategory === category) ? "" : "none";
    }

    // Trigger search again to combine with filter
    filterLaws();
}
