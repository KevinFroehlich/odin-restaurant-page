import "./styles.css"
import { Homepage } from "./homepage.js"
import { Menu } from "./menu.js"
import { About } from "./about.js"

const homeBtn = document.querySelector("#home-button")
homeBtn.addEventListener("click", Homepage)
const menuBtn = document.querySelector("#menu-button")
menuBtn.addEventListener("click", Menu)
const aboutBtn = document.querySelector("#about-button")
aboutBtn.addEventListener("click", About )

Homepage()