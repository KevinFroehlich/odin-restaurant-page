import menu1Image from "./images/menu1.jpeg"
import menu2Image from "./images/menu2.jpg"

function Menu() {
    const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""

    const menuOne = document.createElement("div")
    const menuOneImage = document.createElement("img")
    menuOneImage.src = menu1Image
    menuOneImage.style.height = "10%"
    menuOneImage.style.width = "10%"

    const menuOneHeader = document.createElement("h1")
    menuOneHeader.textContent = "Perfect tree-shaped Cuisine for absolute legends"

    const menuOneText = document.createElement("p")
    menuOneText.textContent = "This is the perfect food for people who enjoy nice walks in the woods, big leafy objects and nature in general."

    menuOne.append(menuOneImage, menuOneHeader, menuOneText)

    const menuTwo = document.createElement("div")
    const menuTwoImage = document.createElement("img")
    menuTwoImage.src = menu2Image
    menuTwoImage.style.height = "10%"
    menuTwoImage.style.width = "10%"

    const menuTwoHeader = document.createElement("h1")
    menuTwoHeader.textContent = "Best sausages for sausage fans out there."
    const menuTwoText = document.createElement("p")
    menuTwoText.textContent = "This is the perfect food for Sausage Connoisseurs, unbeatable in terms of taste and shape."

    menuTwo.append(menuTwoImage, menuTwoHeader, menuTwoText)
    contentContainer.append(menuOne, menuTwo)
    
}

export { Menu }