const btn = document.getElementById("fetchBtn");
const loginInput = document.getElementById("login");
const avatarP = document.getElementById("avatar");
const table = document.getElementById("profile");

function setProfileRow({ name, blog, created }) {
  [...table.querySelectorAll("tr:not(:first-child)")].forEach(tr => tr.remove());

  const tr = document.createElement("tr");
  const safe = v => (v && String(v).trim()) || "N/A";

  const blogCell = document.createElement("td");
  if (blog && blog.trim()) {
    const a = document.createElement("a");
    a.href = blog;
    a.textContent = blog;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    blogCell.appendChild(a);
  } else {
    blogCell.textContent = "N/A";
  }

  tr.innerHTML = `
    <td>${safe(name)}</td>
    <td></td>
    <td>${created ? new Date(created).toLocaleDateString() : "N/A"}</td>
  `;
  tr.children[1].replaceWith(blogCell);
  table.appendChild(tr);
}

btn.addEventListener("click", () => {
  const login = loginInput.value.trim();
  if (!login) {
    console.error("Please enter a GitHub login.");
    return;
  }

  avatarP.innerHTML = "";
  setProfileRow({ name: "", blog: "", created: "" });

  fetch(`https://api.github.com/users/${(login)}`)
    .then(res => {
      if (!res.ok) {
        console.error(`HTTP ${res.status} (${res.statusText})`);
      }
      return res.json();
    })
    .then(data => {
      if (data.avatar_url) {
        const img = document.createElement("img");
        img.src = data.avatar_url;
        img.alt = `${data.login || "User"}'s avatar`;
        avatarP.innerHTML = "";
        avatarP.appendChild(img);
      }

      setProfileRow({
        name: data.name,
        blog: data.blog,
        created: data.created_at
      });
    })
    .catch(err => {
      console.error("Fetch error:", err);
    });
});
