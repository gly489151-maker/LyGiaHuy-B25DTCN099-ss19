let contact = [];
let editIndex = -1;

const form = document.getElementById("contact-form");
const nameInput = document.getElementById("contact-name");
const phoneInput = document.getElementById("contact-phone");
const emailInput = document.getElementById("contact-email");
const tbody = document.getElementById("contact-tbody");
const btnSubmit = document.querySelector(".btn-add");

// ================= RENDER =================
function renderTask() {
  tbody.innerHTML = "";

  if (contact.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="5" class="empty-state">
          <p>Chưa có liên hệ nào</p>
        </td>
      </tr>
    `;
    return;
  }

  contact.forEach((value, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${value.name}</td>
        <td>${value.phone}</td>
        <td>${value.email}</td>
        <td>
          <div class="action-buttons">
            <button class="btn-edit" onclick="editContact(${index})">Sửa</button>
            <button class="btn-delete" onclick="deleteContact(${index})">Xóa</button>
          </div>
        </td>
      </tr>
    `;
  });
}

function validateInput(name, phone, email) {
  if (name === "") {
    alert("Tên không được để trống");
    return false;
  }

  if (name.length < 3) {
    alert("Tên phải >= 3 ký tự");
    return false;
  }

  if (phone === "") {
    alert("Số điện thoại không được để trống");
    return false;
  }

  if (!/^[0-9]{9,11}$/.test(phone)) {
    alert("Số điện thoại không hợp lệ");
    return false;
  }
  if(phone < 0){
    alert("So dien thoai phai lon hon 0");
  }

  if (email === "") {
    alert("Email không được để trống");
    return false;
  }

  return true;
}

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = nameInput.value.trim();
  let phone = phoneInput.value.trim();
  let email = emailInput.value.trim();

  if (!validateInput(name, phone, email)) return;

  let newContact = { name, phone, email };

  if (editIndex === -1) {
    contact.push(newContact);
    alert("Thêm thành công!");
  } else {
    contact[editIndex] = newContact;
    alert("Cập nhật thành công!");
    editIndex = -1;
    btnSubmit.textContent = "Thêm";
  }

  form.reset();
  renderTask();
});

function editContact(index) {
  let c = contact[index];

  nameInput.value = c.name;
  phoneInput.value = c.phone;
  emailInput.value = c.email;

  editIndex = index;
  btnSubmit.textContent = "Cập nhật";
}

function deleteContact(index) {
  let confirmDelete = confirm("Bạn có chắc muốn xóa không?");
  if (!confirmDelete) return;

  contact.splice(index, 1);
  alert("Xóa thành công!");
  renderTask();
}

renderTask();