import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // DONE: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  const params = new URLSearchParams(search);

  // Place holder for functionality to work in the Stubs
  return params.get("adventure");
}

//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // DONE: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  const url = config.backendEndpoint + "/adventures/detail?adventure=" + adventureId;

  try {
    const headers = await fetch(url);
    const result = await headers.json();
    return result;
  } catch(exception) {
    console.log(`Error while fetching adventure details. Id: ${adventureId}, url: ${url}, error: ${exception}`);
    return null;
  }
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // DONE: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
  document.querySelector("#adventure-name").textContent = adventure.name;
  document.querySelector("#adventure-subtitle").textContent = adventure.subtitle;
  document.querySelector("#adventure-content").textContent = adventure.content;

  const photoGallery = document.querySelector("#photo-gallery");
  photoGallery.innerHTML = "";

  for(const image of adventure.images) {
    const imageDiv = document.createElement("div");
    imageDiv.classList.add("col-12");

    const imageTag = document.createElement("img");
    imageTag.classList.add("activity-card-image");
    imageTag.src = image;

    imageDiv.append(imageTag);
    photoGallery.append(imageDiv);
  }
}

function makeCarouselIndicator(images) {
  const carouselIndicators = document.createElement("div");
  carouselIndicators.classList.add("carousel-indicators");

  for(let index=0; index<images.length; ++index) {
    const indicatorBtn = document.createElement("button");
    indicatorBtn.type = "button";
    indicatorBtn.setAttribute("data-bs-target", "#adventureCarousel");
    indicatorBtn.setAttribute("data-bs-slide-to", index);
    indicatorBtn.setAttribute("aria-label", `Slide ${index + 1}`);

    if(index === 0) {
      indicatorBtn.classList.add("active");
      indicatorBtn.setAttribute("aria-current", "true");
    }

    carouselIndicators.append(indicatorBtn);
  }

  return carouselIndicators;
}

function makeCarouselInnerDiv(images) {
  const carouselInnerDiv = document.createElement("div");
  carouselInnerDiv.classList.add("carousel-inner");
  
  for(const [index, image] of images.entries()) {
    const imageDiv = document.createElement("div");
    imageDiv.classList.add("carousel-item");
    if(index === 0) {
      imageDiv.classList.add("active");
    }

    const imageTag = document.createElement("img");
    imageTag.classList.add("activity-card-image");
    imageTag.src = image;

    imageDiv.append(imageTag);
    carouselInnerDiv.append(imageDiv);
  }

  return carouselInnerDiv;
}

function makeCarouselControlLeft() {
  const controlLeft = document.createElement("button");

  controlLeft.classList.add("carousel-control-prev");
  controlLeft.type = "button";
  controlLeft.setAttribute("data-bs-target", "#adventureCarousel");
  controlLeft.setAttribute("data-bs-slide", "prev");

  controlLeft.innerHTML = `
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  `

  return controlLeft;
}

function makeCarouselControlRight() {
  const controlRight = document.createElement("button");

  controlRight.classList.add("carousel-control-next");
  controlRight.type = "button";
  controlRight.setAttribute("data-bs-target", "#adventureCarousel");
  controlRight.setAttribute("data-bs-slide", "next");

  controlRight.innerHTML = `
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  `

  return controlRight;
}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // DONE: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure images
  const photoGallery = document.querySelector("#photo-gallery");
  photoGallery.innerHTML = "";

  const galleryCol = document.createElement("div");
  galleryCol.classList.add("col-12");

  const carouselDiv = document.createElement("div");
  carouselDiv.classList.add("carousel", "slide");
  carouselDiv.id = "adventureCarousel";

  const carouselIndicators = makeCarouselIndicator(images);
  const carouselInnerDiv = makeCarouselInnerDiv(images);
  const carouselControlLeft = makeCarouselControlLeft();
  const carouselControlRight = makeCarouselControlRight();

  carouselDiv.append(carouselIndicators, carouselInnerDiv, carouselControlLeft, carouselControlRight);
  galleryCol.append(carouselDiv);
  photoGallery.append(galleryCol);
}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // DONE: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
  const soldOutDiv = document.querySelector("#reservation-panel-sold-out");
  const reservationDiv = document.querySelector("#reservation-panel-available");

  if(adventure.available) {
    soldOutDiv.style.display = "none";
    reservationDiv.style.display = "block";
    document.querySelector("#reservation-person-cost").textContent = adventure.costPerHead;
  } else {
    soldOutDiv.style.display = "block";
    reservationDiv.style.display = "none";
  }
}

//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // DONE: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
  const totalCost = persons * adventure.costPerHead;
  document.querySelector("#reservation-cost").textContent = totalCost;
}

//Implementation of reservation form submission
function captureFormSubmit(adventure) {
  // DONE: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".
  const form = document.querySelector("#myForm");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    const postBody = Object.fromEntries(formData.entries());
    postBody.adventure = adventure.id;
    postBody.person = +postBody.person;
    const url = config.backendEndpoint + "/reservations/new";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(postBody)
      });

      if(!res.ok) {
        const errorBody = await res.json();
        throw new Error(`Server responded with ${res.statusText} status: ${errorBody.message ?? errorBody}`);
      }

      alert("Success!");
      window.location.reload();

    } catch(err) {
      console.log("Error making reservation. Body:", postBody, `Url: ${url}, Error: ${err}`);
      alert("Failed!");
    }
  });
}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // DONE: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  const banner = document.querySelector("#reserved-banner");
  if(adventure.reserved) {
    banner.style.display = "block";
  } else {
    banner.style.display = "none";
  }
}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};
