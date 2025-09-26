var toogleMenu = document.querySelector('.menuMedia');
var Menu = document.getElementById("menu");

toogleMenu.onclick = function menu() {
    toogleMenu.classList.toggle("active")
    Menu.classList.toggle("responsive")
}