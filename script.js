const images = document.querySelectorAll(".gallery .image img");
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.querySelector(".lightbox-img");
const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");
const filterBtns = document.querySelectorAll(".filters button");

let currentIndex = 0;
let imageArray = Array.from(images);

// Lightbox open
images.forEach((img, index) => {
  img.addEventListener("click", () => {
    lightbox.style.display = "flex";
    lightboxImg.src = img.src;
    currentIndex = index;
  });
});

// Lightbox close
closeBtn.addEventListener("click", () => {
  lightbox.style.display = "none";
});

// Next image
nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % imageArray.length;
  lightboxImg.src = imageArray[currentIndex].src;
});

// Prev image
prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + imageArray.length) % imageArray.length;
  lightboxImg.src = imageArray[currentIndex].src;
});

// Filter functionality
filterBtns.forEach(button => {
  button.addEventListener("click", () => {
    const filter = button.getAttribute("data-filter");
    document.querySelectorAll(".gallery .image").forEach(imgDiv => {
      const category = imgDiv.getAttribute("data-category");
      if (filter === "all" || category === filter) {
        imgDiv.style.display = "block";
      } else {
        imgDiv.style.display = "none";
      }
    });

    // Rebuild imageArray for filtered images
    imageArray = Array.from(document.querySelectorAll(".gallery .image img"))
      .filter(img => img.parentElement.style.display !== "none");
  });
});
