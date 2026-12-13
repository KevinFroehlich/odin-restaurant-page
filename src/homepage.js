import homeImage from "./images/homeImage.jpg"

function Homepage() {
    const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""

    const image = document.createElement("img")
    image.src = homeImage
    image.style.height = "20%"
    image.style.width = "20%"
    contentContainer.append(image)

    const headline = document.createElement("h1")
    headline.textContent = "Best Restaurant"
    contentContainer.append(headline)

    const text = document.createElement("p")
    text.textContent = "This is the best Restaurant ever."
    contentContainer.append(text)
}

export { Homepage }