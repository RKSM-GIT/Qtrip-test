import config from "../conf/index.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  // TODO: MODULE_RESERVATIONS
  // 1. Fetch Reservations by invoking the REST API and return them
  const url = config.backendEndpoint + "/reservations/";

  try {
    const header = await fetch(url);
    const response = await header.json();
    console.log(response);
    return response;
  } catch(err) {
    console.log(`Error fetching reservations. URL: ${url}, Body:`, err);
  }


  // Place holder for functionality to work in the Stubs
  return null;
}

//Function to add reservations to the table. Also; in case of no reservations, display the no-reservation-banner, else hide it.
function addReservationToTable(reservations) {
  // TODO: MODULE_RESERVATIONS
  // 1. Add the Reservations to the HTML DOM so that they show up in the table

  //Conditionally render the no-reservation-banner and reservation-table-parent
  const noReservationBanner = document.querySelector("#no-reservation-banner");
  const tableParent = document.querySelector("#reservation-table-parent"); 
  if(!reservations || !reservations.length) {
    noReservationBanner.style.display = "block";
    tableParent.style.display = "none";
    return;
  } else {
    noReservationBanner.style.display = "none";
    tableParent.style.display = "block";
  }

  /*
    Iterating over reservations, adding it to table (into div with class "reservation-table") and link it correctly to respective adventure
    The last column of the table should have a "Visit Adventure" button with id=<reservation-id>, class=reservation-visit-button and should link to respective adventure page

    Note:
    1. The date of adventure booking should appear in the format D/MM/YYYY (en-IN format) Example:  4/11/2020 denotes 4th November, 2020
    2. The booking time should appear in a format like 4 November 2020, 9:32:31 pm
  */
  const reservationTable = document.querySelector("#reservation-table");
  reservationTable.innerHTML = "";

  for(const reservation of reservations) {
    const row = document.createElement("tr");

    const formattedDate = new Date(reservation.date).toLocaleDateString("en-IN");

    const reservationTime = new Date(reservation.time);
    const datePart = reservationTime.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
    const timePart = reservationTime.toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    }).toLowerCase();
    
    const formattedTime = `${datePart}, ${timePart}`;

    row.innerHTML = `
      <td>${reservation.id}</td>
      <td>${reservation.name}</td>
      <td>${reservation.adventureName}</td>
      <td>${reservation.person}</td>
      <td>${formattedDate}</td>
      <td>${reservation.price}</td>
      <td>${formattedTime}</td>
      <td id="${reservation.id}">
        <a
          class="reservation-visit-button" 
          href="../detail/?adventure=${reservation.adventure}"
        >
          Visit Adventure
        </a>
      </td>
    `;

    reservationTable.append(row);
  }
}

export { fetchReservations, addReservationToTable };
