var siteName = document.getElementById("siteName");
var siteURL = document.getElementById("siteURL");
var nameWrapper = document.getElementById("nameWrapper");
var urlWrapper = document.getElementById("urlWrapper");
var tableContent = document.getElementById("tableContent");
var sites = [];

if (localStorage.getItem("sites")) {
  sites = JSON.parse(localStorage.getItem("sites"));
} else {
  sites = [];
}
displaySites();

function validateName() {
  var namePattern = /^[A-Za-z\s]{3,}$/;
  if (namePattern.test(siteName.value.trim())) {
    nameWrapper.classList.add("valid");
    nameWrapper.classList.remove("invalid");
  } else {
    nameWrapper.classList.add("invalid");
    nameWrapper.classList.remove("valid");
  }
}

function validateURL() {
  var urlPattern = /^(https?:\/\/|www\.)[a-zA-Z0-9-]+(\.[a-zA-Z]{2,})([\/\w\-.]*)*\/?$/;
  if (urlPattern.test(siteURL.value.trim())) {
    urlWrapper.classList.add("valid");
    urlWrapper.classList.remove("invalid");
  } else {
    urlWrapper.classList.add("invalid");
    urlWrapper.classList.remove("valid");
  }
}

function addSites(event) {
  event.preventDefault();
  var name = siteName.value.trim();
  var url = siteURL.value.trim();
  var urlPattern = /^(https?:\/\/)?(www\.)?[\w\-]+\.[a-z]{2,}([\/\w\-.]*)*\/?$/i;
  if (name.length < 3 || !urlPattern.test(url)) {
    showPopup();
    return;
  }
  sites.push({ name: name, url: url });
  localStorage.setItem("sites", JSON.stringify(sites));
  displaySites();
  clearInput();
}

function displaySites() {
  var html = "";
  for (var i = 0; i < sites.length; i++) {
    html += `
      <tr>
        <td>${i + 1}</td>
        <td>${sites[i].name}</td>
        <td>
          <a href="${sites[i].url}" target="_blank" class="btn btn-success text-center">
            <i class="fa-solid fa-eye"></i> Visit
          </a>
        </td>
        <td>
          <button onclick="deleteSite(${i})" class="btn btn-danger">
            <i class="fa-solid fa-trash"></i> Delete
          </button>
        </td>
      </tr>`;
  }
  tableContent.innerHTML = html;
}


function deleteSite(index) {
  sites.splice(index, 1);
  localStorage.setItem("sites", JSON.stringify(sites)); 
  displaySites();
}

function clearInput() {
  siteName.value = "";
  siteURL.value = "";
}

function showPopup() {
  document.getElementById("errorPopup").style.display = "flex";
}

document.querySelector(".close-btn").addEventListener("click", () => {
  document.getElementById("errorPopup").style.display = "none";
});

document.getElementById("errorPopup").addEventListener("click", (e) => {
  if (e.target.id === "errorPopup") {
    document.getElementById("errorPopup").style.display = "none";
  }
});  
// دي علشان بردو لما اضغط بره الprompt تتقفل مش شرط علي علامة الx
