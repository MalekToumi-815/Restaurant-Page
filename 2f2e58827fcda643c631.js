import './styles.css';
import loadPage from './pageload';
import loadMenu from './menuload';
const HomeButton = document.querySelectorAll("button")[0];
const MenuButton = document.querySelectorAll("button")[1];
HomeButton.addEventListener("click", () => loadPage());
MenuButton.addEventListener("click", () => loadMenu());

loadPage();