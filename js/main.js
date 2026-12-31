// === Hamburger menu === //
const hamburger = document.getElementById("hamburger-menu")
const mobileNav = document.getElementById("mobile-nav")
const closeButton = document.querySelector(".close-button")

const renderMobileNav = () => {
    mobileNav.innerHTML =""
    mobileNav.style.display = "block"

    const links = [ 
        {name: "Úvod", link: "#promo"},
        {name: "Nabídka", link:"#our-offer"},
        {name: "O nás", link: "#about-us"},
        {name: "Kontakt", link: "#contacts"}
    ]

    const list = document.createElement("ul")
    const close = document.createElement("button")
    close.classList.add("close-button")
    close.textContent = "X"

    mobileNav.appendChild(close)
    mobileNav.appendChild(list)

    close.addEventListener("click", () => {
        mobileNav.style.display = "none"
    })

    links.forEach(oneLink => {
        const items = document.createElement("li")
        const links = document.createElement("a")
        
        links.textContent = oneLink.name
        links.href = oneLink.link

        list.appendChild(items)
        items.appendChild(links)

        links.addEventListener("click", () => {
            mobileNav.style.display = "none"
        })
    });
}

hamburger.addEventListener("click", renderMobileNav)