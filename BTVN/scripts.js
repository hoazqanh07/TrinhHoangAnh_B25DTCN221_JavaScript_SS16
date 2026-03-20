let employees = [];
let idAuto = 1;
let editId = null;

const form = document.querySelector("#form");
const nameEl = document.querySelector("#name");
const dobEl = document.querySelector("#dob");
const emailEl = document.querySelector("#email");
const addressEl = document.querySelector("#address");

const tableBody = document.querySelector("#tableBody");
const totalCount = document.querySelector("#total");
const cancelBtn = document.querySelector("#cancelBtn");

// validate
function isValid(name, dob, email, address) {
  if (!name || !dob || !email || !address) {
    alert("Nhập thiếu thông tin!");
    return false;
  }

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regex.test(email)) {
    alert("Email sai định dạng!");
    return false;
  }

  return true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameEl.value.trim();
  const dob = dobEl.value;
  const email = emailEl.value.trim();
  const address = addressEl.value.trim();

  if (!isValid(name, dob, email, address)) return;

  if (editId === null) {
    employees.push({
      id: idAuto++,
      name,
      dob,
      email,
      address
    });
  } else {
    employees = employees.map(emp =>
      emp.id === editId ? { ...emp, name, dob, email, address } : emp
    );
    editId = null;
    cancelBtn.style.display = "none";
  }

  render();
  form.reset();
});

function render() {
  tableBody.innerHTML = employees.map(emp => `
    <tr>
      <td>${emp.id}</td>
      <td>${emp.name}</td>
      <td>${formatDate(emp.dob)}</td>
      <td>${emp.email}</td>
      <td>${emp.address}</td>
      <td>
        <button onclick="editStaff(${emp.id})">Sửa</button>
        <button onclick="deleteStaff(${emp.id})">Xóa</button>
      </td>
    </tr>
  `).join("");

  totalCount.textContent = employees.length;
}

function deleteStaff(id) {
  if (!confirm("Xóa thật không?")) return;
  employees = employees.filter(emp => emp.id !== id);
  render();
}

function editStaff(id) {
  const emp = employees.find(e => e.id === id);
  if (!emp) return;

  nameEl.value = emp.name;
  dobEl.value = emp.dob;
  emailEl.value = emp.email;
  addressEl.value = emp.address;

  editId = id;
  cancelBtn.style.display = "inline";

  window.scrollTo({ top: 0, behavior: "smooth" });
}

cancelBtn.onclick = () => {
  form.reset();
  editId = null;
  cancelBtn.style.display = "none";
};

function formatDate(date) {
  return new Date(date).toLocaleDateString("vi-VN");
}