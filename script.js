const leftButton = document.getElementById("left");
const rightButton = document.getElementById("right");
const currImageId = document.getElementById("banana-counter");
const image = document.getElementById("banana-image");
const sampleDb = [
  {
    id: 1,
    img_link: "images/banana_1.png",
  },
  {
    id: 2,
    img_link: "images/banana_2.png",
  },
  {
    id: 3,
    img_link: "images/banana_3.png",
  },
  {
    id: 4,
    img_link: "images/banana_4.png",
  },
];
leftButton.addEventListener("click", () => {
  const nextImage = getNextImage(Number(currImageId.textContent));
  image.src = nextImage.img_link;
  currImageId.textContent = String(nextImage.id);
});

rightButton.addEventListener("click", () => {
  const prevImage = getPrevImage(Number(currImageId.textContent));
  image.src = prevImage.img_link;
  currImageId.textContent = String(prevImage.id);
});

function getNextImage(currImageId) {
  const nextImageId = ((currImageId + 1) % sampleDb.length) + 1;
  for (let image of sampleDb) {
    if (image.id == nextImageId) {
      return image;
    }
  }
  return "";
}

function getPrevImage(currImageId) {
  const prevImageId = currImageId === 1 ? 4 : currImageId - 1;
  for (let image of sampleDb) {
    if (image.id == prevImageId) {
      return image;
    }
  }
  return "";
}
