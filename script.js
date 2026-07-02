const deskripsi = document.getElementById("deskripsi");
const btnUbah = document.getElementById("btnUbah");

btnUbah.addEventListener("click", function () {
    deskripsi.textContent =
        "Ini adalah fitur deskripsi baru pada branch fitur-deskripsi.";
});