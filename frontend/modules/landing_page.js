import config from "../conf/index.js";

async function init() {
  //Fetches list of all cities along with their images and description
  let cities = await fetchCities();
  console.log(cities);
  if(cities == null)  {
    return;
  }

  //Updates the DOM with the cities
  cities.forEach((key) => {
    addCityToDOM(key.id, key.city, key.description, key.image);
  });
}

//Implementation of fetch call
async function fetchCities() {
  // DONE: MODULE_CITIES
  // 1. Fetch cities using the Backend API and return the data
  const requestUrl = config.backendEndpoint + "/cities";

  try {
    const cities = await fetch(requestUrl);

    return await cities.json();
  } catch(err) {
    console.log(`Error while fetching cities -> URL: ${requestUrl}, Error: ${err}`);
    return null;
  }
}

//Implementation of DOM manipulation to add cities
function addCityToDOM(id, city, description, image) {
  // DONE: MODULE_CITIES
  // 1. Populate the City details and insert those details into the DOM
  const citiesDiv = document.querySelector("#data");

  const column = document.createElement("div");
  column.classList.add("col-6");
  column.classList.add("col-lg-3");
  column.style.marginBottom = "1.5rem";

  const anchorTag = document.createElement("a");
  anchorTag.href = `pages/adventures/?city=${id}`;
  anchorTag.id = id;

  const card = document.createElement("div");
  card.classList.add("activity-card");

  const imageTag = document.createElement("img");
  imageTag.alt = description;
  imageTag.src = image;

  card.append(imageTag);
  anchorTag.append(card);
  column.append(anchorTag);
  citiesDiv.append(column);
}

export { init, fetchCities, addCityToDOM };
