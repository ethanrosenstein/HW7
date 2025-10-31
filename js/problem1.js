const url = "https://raw.githubusercontent.com/bpesquet/thejsway/master/resources/paintings.json";

const table = document.getElementById("paintings");

fetch(url)
  .then(response => response.json())
  .then(paintings => {
    paintings.forEach(painting => {
      const row = document.createElement("tr");
      row.innerHTML = `<td>${painting.name}</td>
        <td>${painting.year}</td>
        <td>${painting.artist}</td>`;
      table.appendChild(row);
    });
  })
  .catch(error => {
    console.error("Error fetching paintings:", error);
  });
