
import config from "../conf/index.js";

function getParams(search) {
  const params = {};
  search.slice(1).split("&").forEach(s => {
    const [key, value] = s.split("=");
    params[key] = value;
  });

  return params;
}

//Implementation to extract city from query params
function getCityFromURL(search) {
  // DONE: MODULE_ADVENTURES
  // 1. Extract the city id from the URL's Query Param and return it
  const params = getParams(search);
  return params["city"];
}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  // DONE: MODULE_ADVENTURES
  // 1. Fetch adventures using the Backend API and return the data
  const url = config.backendEndpoint + `/adventures?city=${city}`;

  try {
    let res = await fetch(url);
    res = await res.json();
    return res;
  } catch(err) {
    console.log(`Error while fetching adventures for ${city}: ${err}`);
    return null;
  }
}

function createAdventureCardInfoDiv(adventure) {
  const mainDiv = document.createElement("div");
  mainDiv.classList.add("adventure-info");

  const topDiv = document.createElement("div");
  const topH5 = document.createElement("h5");
  topH5.textContent = adventure.name;
  const topP = document.createElement("p");
  topP.textContent = `₹${adventure.costPerHead}`;
  topDiv.append(topH5, topP);

  const bottomDiv = document.createElement("div");
  const bottomH5 = document.createElement("h5");
  bottomH5.textContent = "Duration";
  const bottomP = document.createElement("p");
  bottomP.textContent = `${adventure.duration} Hours`;
  bottomDiv.append(bottomH5, bottomP);

  mainDiv.append(topDiv, bottomDiv);
  return mainDiv;
}

function createAdventureCol(adventure) {
  const adventureCol = document.createElement("div");
  adventureCol.classList.add("col-6", "col-lg-3");

  const anchorTag = document.createElement("a");
  anchorTag.id = adventure.id;
  anchorTag.href = `../adventures/detail/?adventure=${adventure.id}`;

  const adventureCard = document.createElement("div");
  adventureCard.classList.add("activity-card");

  const image = document.createElement("img");
  image.src = adventure.image;
  image.alt = "name";

  const categoryBanner = document.createElement("div");
  categoryBanner.textContent = adventure.category;
  categoryBanner.classList.add("category-banner");

  const infoDiv = createAdventureCardInfoDiv(adventure);

  adventureCard.append(image, categoryBanner, infoDiv);
  anchorTag.append(adventureCard);
  adventureCol.append(anchorTag);
  return adventureCol;
}

//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
  // TODO: MODULE_ADVENTURES
  // 1. Populate the Adventure Cards and insert those details into the DOM
  const row = document.querySelector("#data");
  row.innerHTML = "";

  for(const adventure of adventures) {
    const adventureCol = createAdventureCol(adventure);
    row.appendChild(adventureCol);
  }
}

//Implementation of filtering by duration which takes in a list of adventures, the lower bound and upper bound of duration and returns a filtered list of adventures.
function filterByDuration(list, low, high) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on Duration and return filtered list
  const filteredList = list.filter(el => low <= el.duration && el.duration <= high);
  return filteredList;
}

//Implementation of filtering by category which takes in a list of adventures, list of categories to be filtered upon and returns a filtered list of adventures.
function filterByCategory(list, categoryList) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on their Category and return filtered list
  const categorySet = new Set(categoryList.map((el) => el.toLocaleLowerCase()))
  return list.filter(obj => categorySet.has(obj.category.toLocaleLowerCase()));
}

// filters object looks like this filters = { duration: "", category: [] };

//Implementation of combined filter function that covers the following cases :
// 1. Filter by duration only
// 2. Filter by category only
// 3. Filter by duration and category together

function filterFunction(list, filters) {
  // TODO: MODULE_FILTERS
  // 1. Handle the 3 cases detailed in the comments above and return the filtered list of adventures
  // 2. Depending on which filters are needed, invoke the filterByDuration() and/or filterByCategory() methods

  if(filters.duration && filters.duration.length) {
    const arr = filters.duration.split("-");
    const low = +arr[0];
    const high = +arr[1];
    list = filterByDuration(list, low, high);
  }

  if(filters.category && filters.category.length) {
    list = filterByCategory(list, filters.category);
  }

  // Place holder for functionality to work in the Stubs
  return list;
}

const filtersKey = "filters";

//Implementation of localStorage API to save filters to local storage. This should get called everytime an onChange() happens in either of filter dropdowns
function saveFiltersToLocalStorage(filters) {
  // TODO: MODULE_FILTERS
  // 1. Store the filters as a String to localStorage
  localStorage.setItem(filtersKey, JSON.stringify(filters));

  return true;
}

//Implementation of localStorage API to get filters from local storage. This should get called whenever the DOM is loaded.
function getFiltersFromLocalStorage() {
  // TODO: MODULE_FILTERS
  // 1. Get the filters from localStorage and return String read as an object
  const filters = JSON.parse(localStorage.getItem(filtersKey));

  // Place holder for functionality to work in the Stubs
  return filters;
}

//Implementation of DOM manipulation to add the following filters to DOM :
// 1. Update duration filter with correct value
// 2. Update the category pills on the DOM
function generateFilterPillsAndUpdateDOM(filters) {
  // TODO: MODULE_FILTERS
  // 1. Use the filters given as input, update the Duration Filter value and Generate Category Pills
  const parentDiv = document.querySelector("#category-list");
  parentDiv.innerHTML = "";

  for(const category of filters.category) {
    const pill = document.createElement("div");
    pill.classList.add("category-filter");

    // const removeButton = document.createElement("button");
    // removeButton.innerHTML = "&times;";
    // removeButton.addEventListener("click", (e) => {
    //   e.preventDefault();

    //   const filters = getFiltersFromLocalStorage();
    //   filters.category = filters.category.filter(c => c !== category);
    //   filterFunction(list, filters); 
    // });

    const text = document.createElement("span");
    text.textContent = category;

    pill.append(text);

    parentDiv.append(pill);
  }
}

export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};
