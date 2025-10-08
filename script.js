const headline = document.querySelector(".hero-content h1");
const navLinks = document.querySelectorAll(".nav-list a");
const button = document.getElementsByClassName("btn")[0];

console.log(headline);
console.log(navLinks);
console.log(button);

const header = document. querySelector(".header");
header.style.backgroundColor = "#b5651d";
headline.style.fontSize = "3rem";
navLinks.forEach((link) => {
	link.style.color = "#faf0e6";
});

const heroContainer = document.getElementsByClassName("hero-content")[0];
const openingTimes = document.createElement("p");
openingTimes.innerText = "Open daily from 7 AM to 9 PM.";
heroContainer.appendChild(openingTimes);
