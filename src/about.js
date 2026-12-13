function About() {
    const contentContainer = document.querySelector("#content")
    contentContainer.innerHTML = ""

    const address = document.createElement("p")
    address.textContent = "Name: Derp Derpmann, email: derp@derpmann.com"
    const reasonForPage = document.createElement("h1")
    reasonForPage.textContent = "This is a restaurant created by people who enjoy the pleasures of making food, for people who like eating it."

    contentContainer.append(reasonForPage, address)
}

export { About }