
const carousel = document.querySelector(".carousel"); // Fixed typo: "carosel" to "carousel"
let sliders = [];
let slideIndex = 0;

const createSlide = () => {
  if (slideIndex >= movies.length) {
    slideIndex = 0;
  }

  let slide = document.createElement("div");
  var imgElement = document.createElement("img");
  let content = document.createElement("div");
  let h1 = document.createElement("h1");
  let p = document.createElement("p");

  // Corrected typos in appendChild method
  imgElement.appendChild(document.createTextNode(""));
  h1.appendChild(document.createTextNode(movies[slideIndex].name)); // "appenedchild" to "appendChild"
  p.appendChild(document.createTextNode(movies[slideIndex].des)); // "appenedchild" to "appendChild"
  
  content.appendChild(h1); // "appenedChild" to "appendChild"
  content.appendChild(p); // "appenedchild" to "appendChild"
  
  slide.appendChild(content); // "appenedchild" to "appendChild"
  slide.appendChild(imgElement); // "appenedchild" to "appendChild"
  
  carousel.appendChild(slide); // "appenedchild" to "appendChild"

  imgElement.src = movies[slideIndex].image; // Fixed typo: "movie" to "movies"
  slideIndex++;
  
  slide.className = "slider";
  content.className = "slidecontent";
  h1.className = "movietitle";
  p.className = "moviedes";

  sliders.push(slide);

  // Corrected logic for setting marginLeft
  if (sliders.length) {
    sliders[0].style.marginLeft =
      `calc(-${100 * (sliders.length - 2)}% - ${30 * (sliders.length - 2)}px)`; // Fixed typo: "cal" to "calc" and corrected the index logic
  }
};

for (let i = 0; i<3; i++) {
  createSlide();
}

setInterval(() => {
  createSlide(); // Fixed typo: "cretaeSlide" to "createSlide"
}, 3000);

const videoCard = [...document.querySelectorAll(".videocard")];
videoCard.forEach((item) => {
  item.addEventListener("mouseover", () => {
    let video = item.children[1];
    video.play();
  });
  item.addEventListener("mouseleave", () => {
    let video = item.children[1];
    video.pause();
  });
});
let cardContainers=[...document.querySelectorAll('.cardcontainer')];
let preBtns=[...document.querySelectorAll('prebtn')];
let nextBtn=[...document.querySelectorAll('nextbtn')];
cardContainers.forEach((items,i)=>{
  let containerDimensions = item.getBoundingClientRect();
  let containerWidth = containerDimensions.width;
  nextBtns[i].addEventListener('click',()=>{
    item.scrollLeft += containerWidth - 200;
  })
  preBtns[i].addEventListener('click',()=>{
    item.scrollLeft -= containerWidth + 200;
  })
})