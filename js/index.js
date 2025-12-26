var totalCount = document.getElementById("contanctCount");
var favCount = document.getElementById("favoriteCount")
var emgCount = document.getElementById("emergencyCount");
var favContacts = document.getElementById("favContacts");
var noFavContacts = document.getElementById("no-favContacts")
var emgContacts = document.getElementById("emgContacts");
var noEmgContacts = document.getElementById("no-emgContacts");
var manageContact = document.getElementById("manage-contact");
var contactImg = document.getElementById("photoInput")
var contactName = document.getElementById("fullName");
var contactPhone = document.getElementById("phoneNumber");
var contactEmail = document.getElementById("email");
var contactAddress = document.getElementById("address");
var contactGroup = document.getElementById("group");
var contactNotes = document.getElementById("notes");
var contactFavorite = document.getElementById("favorite");
var contactEmergency = document.getElementById("emergency");
var noContacts = document.getElementById("no-contacts");
var searchInput = document.getElementById("search");
var addBtn = document.getElementById("addBtn");
var updateBtn = document.getElementById("updateBtn");
var contacts = document.getElementById("contacts-items");
const modal = document.getElementById('staticBackdrop');

var regex = {
  fullName: {
    value: /^(?=.*[A-Za-z])[A-Za-z ]{2,50}$/,
    isValid: false,
  },
  phoneNumber: {
    value: /^01[0125][0-9]{8}$/,
    isValid: false
  }
}


var currentIndex;
var contactList = [];

var contactId = localStorage.getItem("contactId") ? Number(localStorage.getItem("contactId")) : 0;

if (localStorage.getItem("contactList") != null) {
  contactList = JSON.parse(localStorage.getItem("contactList"));
}
displayContacts(contactList);


function displayContacts(list) {
  displayCounts();
  displayFavorites(list);
  displayEmergencies(list)
  checkAvailableContacts(list);

  var allContacts = ``;

  for (var i = 0; i < list.length; i++) {
    allContacts += `
      <div class="col-md-6">
        <div class="item rounded-4 border border-light-subtle bg-white overflow-hidden d-flex flex-column justify-content-between">
            <div class="p-3">
                <div class="d-flex align-items-center">
                    <div class="icon  ${list[i].bgClass} rounded-xl d-flex justify-content-center align-items-center me-2 position-relative">
                        <span class="text-white fw-600 fs-18">${getFirstLetters(list[i].name)}</span>
                        <span class="${list[i].favorite ? '' : 'd-none'} position-absolute star-icon rounded-item border-2 border border-white rounded-circle bg-amber-400 d-flex justify-content-center align-items-center">
                        <i class="fa fa-star text-white fs-8"></i></span>
                        <span class="${list[i].emergency ? '' : 'd-none'} position-absolute heart-icon rounded-item border-2 border border-white rounded-circle bg-rose-500 d-flex justify-content-center align-items-center">
                        <i class="fa fa-heart-pulse text-white fs-8"></i></span>
                    </div>
                    <div class="ps-1">
                        <p class="text-gray-900 fw-600 fs-16 mb-1">${list[i].newName? list[i].newName: list[i].name}</p>
                        <div class="d-flex align-items-center">
                            <div
                                class="tel-icon d-flex justify-content-center align-items-center rounded-md me-2 bg-blue-100">
                                <i class="fa fa-phone fs-9 text-blue-600"></i>
                            </div>
                            <p class="text-gray-500 fs-14">${list[i].newPhone? list[i].newPhone: list[i].phone}</p>
                        </div>
                    </div>
                </div>
                <div class="mb-2 d-flex align-items-center mt-2 pt-1">
                    <div
                        class="msg-icon d-flex rounded-3 justify-content-center align-items-center bg-violet-100">
                        <i class="fa fa-envelope text-violet-600 fs-10"></i>
                    </div>
                    <p class="ms-2 text-gray-600 fs-14">${list[i].newEmail? list[i].newEmail: list[i].email}</p>
                </div>
                <div class="d-flex align-items-center">
                    <div
                        class="msg-icon d-flex rounded-3 justify-content-center align-items-center bg-emerald-100">
                        <i class="fa fa-location-dot text-emerald-600 fs-10"></i>
                    </div>
                    <p class="ms-2 text-gray-600 fs-14">${list[i].address}</p>
                </div>
                <div class="mt-2 pt-1 d-flex gap-1">
                    <span
                        class="${list[i].group == '0' ? 'd-none' : getGroupClasses(list[i].group)} px-2 py-1 rounded-2 fs-12 fw-500">${list[i].group}</span>
                    <span class="${list[i].emergency ? '' : 'd-none'} px-2 py-1 rounded-2 fs-12 bg-rose-50 text-rose-600 fw-500">
                        <i class="fa fa-heart-pulse"></i>
                        Emergency
                    </span>                                            
                </div>
            </div>
            <div
                class="item-footer px-3 py-2 bg-gray-50 d-flex justify-content-between align-items-center border-top border-light-subtle">
                <div class="d-flex align-items-center gap-2 py-1">
                    <button class="btn item-icon tel-icon rounded-3 bg-emerald-50 transition-2">
                        <a href="tel:${list[i].phone}"
                            class="w-100 h-100 d-flex justify-content-center align-items-center fs-14 text-decoration-none text-emerald-600">
                            <i class="fa fa-phone"></i>
                        </a>
                    </button>
                    <button class="btn item-icon mail-icon rounded-3 bg-violet-50 transition-2">
                        <a href="mailto:${list[i].email}"
                            class="w-100 h-100 d-flex justify-content-center align-items-center fs-14 text-decoration-none text-violet-600">
                            <i class="fa fa-envelope"></i>
                        </a>
                    </button>
                </div>
                <div class="d-flex align-items-center gap-2 py-1">
                    <button onclick="updateFavStatus(${list[i].id})"
                        class="btn item-icon ${list[i].favorite ? 'star-icon-selected' : 'star-icon'} rounded-3 transition-2 d-flex justify-content-center align-items-center">
                        <i class="${list[i].favorite ? 'fa fa-star' : 'fa-regular fa-star'} fs-14"></i>
                    </button>
                    <button onclick="updateEmgStatus(${list[i].id})"
                        class="btn item-icon ${list[i].emergency ? 'heart-icon-selected' : 'heart-icon'} rounded-3 transition-2 d-flex justify-content-center align-items-center">
                        <i class="${list[i].emergency ? 'fa fa-heart-pulse' : 'fa-regular fa-heart'} fs-14"></i>
                    </button>
                    <button onclick="getContactToUpdate(${list[i].id})" data-bs-toggle="modal" data-bs-target="#staticBackdrop"
                        class="btn item-icon pen-icon rounded-3 transition-2 d-flex justify-content-center align-items-center">
                        <i class="fa fa-pen text-gray-500 fs-14"></i>
                    </button>
                    <button onclick="deleteContact(${list[i].id})"
                        class="btn item-icon delete-icon rounded-3 transition-2 d-flex justify-content-center align-items-center">
                        <i class="fa fa-trash text-gray-500 fs-14"></i>
                    </button>
                </div>
            </div>
        </div>
    </div>`
  }

  contacts.innerHTML = allContacts;
}

function searchContact(search) {
  var searchValue = search.trim();
  var searchList = [];

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].name.toLowerCase().includes(searchValue.toLowerCase())
      || contactList[i].phone.toLowerCase().includes(searchValue.toLowerCase())
      || contactList[i].email.toLowerCase().includes(searchValue.toLowerCase())) {
        
        contactList[i].newName = contactList[i].name.toLowerCase().replace(searchValue.toLowerCase(), `<span class="text-danger">${searchValue}</span>`)
        contactList[i].newEmail = contactList[i].email.toLowerCase().replace(searchValue.toLowerCase(), `<span class="text-danger">${searchValue}</span>`)
        contactList[i].newPhone = contactList[i].phone.toLowerCase().replace(searchValue.toLowerCase(), `<span class="text-danger">${searchValue}</span>`)
        
        searchList.push(contactList[i]);
    }
  }
  displayContacts(searchList);
}

function sortContacts() {
  var sortValue = document.getElementById("sort").value;

  if (sortValue === 'a-z') {
    contactList.sort(function (a, b) {
      return a.name.localeCompare(b.name);
    });
  }
  else if (sortValue === 'z-a') {
    contactList.sort(function (a, b) {
      return b.name.localeCompare(a.name);
    });
  }

  displayContacts(contactList);
}

function updateContact() {
  contactList[currentIndex].name = contactName.value;
  contactList[currentIndex].phone = contactPhone.value;
  contactList[currentIndex].email = contactEmail.value;
  contactList[currentIndex].address = contactAddress.value;
  contactList[currentIndex].group = contactGroup.value;
  contactList[currentIndex].notes = contactNotes.value;
  contactList[currentIndex].favorite = contactFavorite.checked;
  contactList[currentIndex].emergency = contactEmergency.checked;

  if (validateContact(contactList[currentIndex])) {
    displayContacts(contactList);
    updateLocalStorage();
    closeModal();
    updateInputs();
    successMessage("Updated", "Contact updated successfully")

    addBtn.classList.remove('d-none');
    updateBtn.classList.add('d-none');
  }
}

function getContactToUpdate(id) {
  addBtn.classList.add('d-none');
  updateBtn.classList.remove('d-none');
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].id == id) {
      currentIndex = i;
      contactName.value = contactList[i].name;
      contactPhone.value = contactList[i].phone;
      contactEmail.value = contactList[i].email;
      contactAddress.value = contactList[i].address;
      contactGroup.value = contactList[i].group;
      contactNotes.value = contactList[i].notes;
      contactFavorite.checked = contactList[i].favorite;
      contactEmergency.checked = contactList[i].emergency;
      break;
    }
  }
}

function validateContactInput(element) {
  if (regex[element.id].value.test(element.value)) {
    element.nextElementSibling.classList.add("d-none");
    regex[element.id].isValid = true;
  }
  else {
    element.nextElementSibling.classList.remove("d-none");
    regex[element.id].isValid = false;
  }
}

function updateInputs(config) {
  contactName.value = config ? config.name : null;
  contactPhone.value = config ? config.phone : null;
  contactEmail.value = config ? config.email : null;
  contactAddress.value = config ? config.address : null;
  contactGroup.value = config ? config.group : "0";
  contactNotes.value = config ? config.notes : null;
  contactFavorite.checked = config ? config.favorite : false;
  contactEmergency.checked = config ? config.emergency : false;
  // contactImg.files[0].name = '';
}

function addContact() {
  var contact = {
    id: contactId++,
    name: contactName.value,
    phone: contactPhone.value,
    email: contactEmail.value,
    address: contactAddress.value,
    group: contactGroup.value,
    notes: contactNotes.value,
    favorite: contactFavorite.checked,
    emergency: contactEmergency.checked,
    bgClass: getRandomBG(),
    // image: contactImg.files[0].name
  }

  if (validateContact(contact)) {
    contactList.push(contact);
    updateLocalStorage();
    displayContacts(contactList);
    successMessage("Added", "Contact added successfully");
    closeModal();
    updateInputs();
  }
}

function validateContact(contact) {
  var isvalid = false;
  if (contact.name == '') {
    errorMessage("Missing Name", "Please enter a name for the contact!")
    return isvalid;
  }

  if (contact.phone == '') {
    errorMessage("Missing Phone", "Please enter a phone number!")
    return isvalid;
  }

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].phone == contact.phone && i != currentIndex) {
      errorMessage("Duplicate Phone Number", `A contact with this phone number already exists: 
            ${contactList[i].name}`)
      return isvalid;
    }
  }

  isvalid = true;
  return isvalid;
}

function clearAddInputs() {
  updateInputs();
  addBtn.classList.remove('d-none');
  updateBtn.classList.add('d-none');
}

function checkAvailableContacts(list) {
  if (list.length > 0) {
    noContacts.classList.add("d-none");
  } else {
    noContacts.classList.remove("d-none");
  }
}

function getFirstLetters(name) {
  let fullName = name.trim().split(' ');
  let letters = '';

  for (let i = 0; i < fullName.length && letters.length < 2; i++) {
    if (fullName[i].length > 0) {
      letters += fullName[i][0].toUpperCase();
    }
  }

  return letters;
}

function getRandomBG() {
  var bgList = ['gradient-violet', 'gradient-blue', 'gradient-fuchsia', 'gradient-sky'];
  var random = Math.floor(Math.random() * bgList.length)
  return bgList[random]
}

function getGroupClasses(group) {
  switch (group) {
    case 'Family':
      return 'text-blue-700 bg-blue-100';
    case 'Friends':
      return 'text-green-700 bg-green-100';
    case 'Work':
      return 'text-purple-700 bg-purple-100';
    case 'School':
      return 'text-amber-700 bg-amber-100';
    case 'Other':
      return 'text-gray-700 bg-gray-100';
    default:
      return 'd-none';
  }
}

function deleteContact(id) {
  Swal.fire({
    title: "Delete Contact?",
    text: "Are you sure you want to delete this contact?",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "rgb(220, 38, 38)",
    cancelButtonColor: "oklab(0.547087 -0.00225058 -0.0230449)",
    confirmButtonText: "Yes, delete it!"
  }).then((result) => {
    if (result.isConfirmed) {
      for (var i = 0; i < contactList.length; i++) {
        if (contactList[i].id == id) {
          contactList.splice(i, 1);
        }
      }
      updateLocalStorage();
      displayContacts(contactList);

      successMessage("Deleted!", "Contact delete successfully")
    }
  });
}

function updateFavStatus(id) {
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].id == id) {
      contactList[i].favorite = !contactList[i].favorite;
      break;
    }
  }
  updateLocalStorage();
  displayContacts(contactList);
}

function updateEmgStatus(id) {
  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].id == id) {
      contactList[i].emergency = !contactList[i].emergency;
      break;
    }
  }
  updateLocalStorage();
  displayContacts(contactList);
}

function displayFavorites(list) {
  var count = getCount();


  if (count.favorite == 0 ||list.length==0) {
    noFavContacts.classList.remove("d-none");
    favContacts.classList.add("d-none");
  }
  else {
    noFavContacts.classList.add("d-none");
    favContacts.classList.remove("d-none");

    var favContactsList = ``;
    for (var i = 0; i < list.length; i++) {
      favContactsList += `
        <div class="col-md-6 col-xl-12">
          <div
              class="p-2 contact cursor-pointer d-flex justify-content-between align-items-center bg-gray-50 rounded-xl transition-2 gap-2">
              <div class="d-flex align-items-center gap-2">
                  <div
                      class="icon ${list[i].bgClass} d-flex justify-content-center align-items-center text-white fs-14 rounded-3">${getFirstLetters(list[i].name)}</div>
                  <div>
                      <h4 class="fs-12 fs-xl-14 text-gray-900 mb-1 fw-500">${list[i].name}</h4>
                      <p class="fs-10 fs-xl-12 text-gray-500">${list[i].phone}</p>
                  </div>
              </div>
              <div class="call-icon transition-2 bg-emerald-100 rounded-2">
                  <a href="tel:${list[i].phone}"
                      class="text-decoration-none w-100 h-100 d-flex justify-content-center align-items-center text-emerald-600 transition-2">
                      <i class="fa fa-phone fs-14"></i>
                  </a>
              </div>
          </div>
      </div> `
    }
    favContacts.innerHTML = favContactsList;
  }
}

function displayEmergencies(list) {
  var count = getCount();

  if (count.emergency == 0 ||list.length==0) {
    noEmgContacts.classList.remove("d-none");
    emgContacts.classList.add("d-none");
  }
  else {
    noEmgContacts.classList.add("d-none");
    emgContacts.classList.remove("d-none");

    var emgContactsList = ``;
    for (var i = 0; i < list.length; i++) {
      emgContactsList += `
          <div class="col-md-6 col-xl-12">
            <div
                class="p-2 contact cursor-pointer d-flex justify-content-between align-items-center bg-gray-50 rounded-xl transition-2 gap-2">
                <div class="d-flex align-items-center gap-2">
                    <div
                        class="icon ${list[i].bgClass} d-flex justify-content-center align-items-center text-white fs-14 rounded-3">${getFirstLetters(list[i].name)}</div>
                    <div>
                        <h4 class="fs-12 fs-xl-14 text-gray-900 mb-1 fw-500">${list[i].name}</h4>
                        <p class="fs-10 fs-xl-12 text-gray-500">${list[i].phone}</p>
                    </div>
                </div>
                <div class="call-icon transition-2 bg-rose-100 rounded-2">
                    <a href="tel:${list[i].phone}"
                        class="text-decoration-none w-100 h-100 d-flex justify-content-center align-items-center text-rose-600 transition-2">
                        <i class="fa fa-phone fs-14"></i>
                    </a>
                </div>
            </div>
        </div>`
    }
    emgContacts.innerHTML = emgContactsList
  }
}

function getCount() {
  var totalFavorites = 0, totalEmergengies = 0;
  var totalcount = contactList.length;

  for (var i = 0; i < contactList.length; i++) {
    if (contactList[i].favorite) totalFavorites++
    if (contactList[i].emergency) totalEmergengies++
  }

  return {
    total: contactList.length,
    favorite: totalFavorites,
    emergency: totalEmergengies
  }
}

function displayCounts() {
  var count = getCount();

  totalCount.innerHTML = `<p class="text-gray-500 fw-500 fs-12 text-uppercase">Total</p>
                            <p class="text-gray-900 fs-20 fs-md-24 fw-700">${count.total}</p>`

  favCount.innerHTML = `<p class="text-gray-500 fw-500 fs-12 text-uppercase">Favorites</p>
                          <p class="text-gray-900 fs-20 fs-md-24 fw-700">${count.favorite}</p>`

  emgCount.innerHTML = `<p class="text-gray-500 fw-500 fs-12 text-uppercase">Emergency</p>
                          <p class="text-gray-900 fs-20 fs-md-24 fw-700">${count.emergency}</p>`

  manageContact.innerHTML = `<h2 class="text-gray-900 fw-700 mb-1">All Contacts</h2>
                              <p class="fs-14 text-gray-500" >Manage and organize your ${count.total} contacts</p>`
}

function successMessage(msgTitle, msgText) {
  Swal.fire({
    icon: "success",
    title: msgTitle,
    text: msgText,
    showConfirmButton: false,
    timer: 1200,
    draggable: true
  });
}

function errorMessage(msgTitle, msgText) {
  Swal.fire({
    icon: "error",
    title: msgTitle,
    text: msgText,
    showConfirmButton: true,
  });
}

function updateLocalStorage() {
  localStorage.setItem("contactId", contactId);
  localStorage.setItem("contactList", JSON.stringify(contactList));
}

function closeModal() {
  //to close modal
  const modalInstance = bootstrap.Modal.getInstance(modal);
  modalInstance.hide();
}

modal.addEventListener('show.bs.modal', () => {
  document.body.classList.add('modal-blur');
});

modal.addEventListener('hidden.bs.modal', () => {
  document.body.classList.remove('modal-blur');
});