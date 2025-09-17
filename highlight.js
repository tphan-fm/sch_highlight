document.addEventListener("DOMContentLoaded", function () {
  const today = new Date();
  let year = today.getFullYear();
  let month = today.getMonth(); // 0 = Jan
  let date = today.getDate();
  let dayOfWeek = today.getDay(); // 0 = Sun, 6 = Sat

  // Function to get days in a month
  function daysInMonth(year, month) {
    return new Date(year, month + 1, 0).getDate();
  }

  // If weekend, move to next Monday
  if (dayOfWeek === 0) { // Sunday
    date += 1;
  } else if (dayOfWeek === 6) { // Saturday
    date += 2;
  }

  // Wrap to next month if necessary
  const dim = daysInMonth(year, month);
  if (date > dim) {
    date = date - dim;
    month = (month + 1) % 12;
    if (month === 0) year += 1; // wrap year if December
  }

  const table = document.getElementById("calendar");
  if (!table) return;

  const rows = table.getElementsByTagName("tr");

  // Loop through table cells
  for (let i = 1; i < rows.length; i++) { // skip header
    const cells = rows[i].getElementsByTagName("td");
    for (let j = 0; j < cells.length; j++) {
      const cellNum = parseInt(cells[j].textContent, 10);
      if (cellNum === date) {
        cells[j].classList.add("highlight");
        return; // stop once found
      }
    }
  }
});
