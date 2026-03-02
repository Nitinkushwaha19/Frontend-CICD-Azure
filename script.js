const API = "/api/users"; // Nginx reverse proxy handles this

const form = document.getElementById("userForm");
const table = document.getElementById("userTable");

form.addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  fetch(API, { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({name,email}) })
    .then(()=> { form.reset(); loadUsers(); });
});

function loadUsers(){
  fetch(API)
    .then(res=>res.json())
    .then(users=>{
      table.innerHTML = "";
      users.forEach(user=>{
        table.innerHTML += `
          <tr>
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td><button class="delete-btn" onclick="deleteUser(${user.id})">Delete</button></td>
          </tr>
        `;
      });
    });
}

function deleteUser(id){
  fetch(`${API}/${id}`, {method:"DELETE"}).then(loadUsers);
}
