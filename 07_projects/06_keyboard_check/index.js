const insert= document.getElementById('insert');

window.addEventListener('keydown', function(e) {
    console.log(e);
    insert.innerHTML = `
    <div class="color">
    <table>
  <tr>
    <th>Key</th>
    <th>code</th>
    <th>KeyCode</th>
  </tr>
  <tr>
    <td>${e.key === " " ? "space" : e.key}</td>
    <td>${e.code}</td>
    <td>${e.keyCode}</td>
  </tr>
  </table>
    <div>`
})