const form = document.getElementById('workForm');
const logTable = document.querySelector('#logTable tbody');

form.addEventListener('submit', function (e) {
  e.preventDefault();
  const client = document.getElementById('client').value;
  const date = document.getElementById('date').value;
  const hours = document.getElementById('hours').value;
  const notes = document.getElementById('notes').value;

  const row = document.createElement('tr');
  row.innerHTML = `<td>${client}</td><td>${date}</td><td>${hours}</td><td>${notes}</td>`;
  logTable.appendChild(row);

  form.reset();
});