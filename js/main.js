let username = document.getElementById("uname");
let password = document.getElementById("pwd");
let modal = document.querySelector('.modal')
let navSidebar = document.querySelector(".nav-sidebar")
let SidebarUl = document.querySelector(".nav-sidebar ul");
let SidebarTitle = document.querySelector(".nav-sidebar span");
let SidebarLinks = document.querySelectorAll(".nav-sidebar a");
let ToggleBtn = document.querySelector(".btn-toggle-nav");

function validateLogin() {
  if (username.value.trim() === "") {
    alert("Please fill in your user name");
    return false;
  }
  if (password.value.trim() === "") {
    alert("Please fill in your password");
    return false;
  }
  if (username.value.trim() != "shameeg" || password.value.trim() != "******") {
   modal.style.visibility= 'visible'
   return false;
  }
  else{
    modal.style.visibility = "hidden";
    sessionStorage.setItem("isLoggedIn", "true"); // Save login session
    window.location.href = "index.html";
   return false;
  }
  
}

function dismissModal(){
    modal.style.visibility = 'hidden';
  password.value = ''; 
  password.focus();    
}

function noModal() {
  if (username.value.trim() === "" && password.value.trim() === "") {
   modal.style.visibility = "hidden" 
  }
}
if (window.location.pathname.endsWith("index.html") || window.location.pathname === "/") {
  if (sessionStorage.getItem("isLoggedIn") !== "true") {
    window.location.href = "login.html";
  }
}

let toggleNAvStatus = false;
function toggleNav() {
  if (toggleNAvStatus === false) {
    SidebarUl.style.visibility = "visible";
    navSidebar.style.width = "272px";
    ToggleBtn.style.transform = "rotate(90deg)";
    SidebarTitle.style.opacity = "0.5";
     for (let i = 0; i < SidebarLinks.length; i++) {
      SidebarLinks[i].style.opacity = "1";
    }
  
  toggleNAvStatus  = true;
  }else{
    SidebarUl.style.visibility="hidden";
    navSidebar.style.width = "50px";
    ToggleBtn.style.transform = "rotate(0deg)";
    SidebarTitle.style.opacity= "0";
     for (let i = 0; i < SidebarLinks.length; i++) {
      SidebarLinks[i].style.opacity = "0";
    }
  toggleNAvStatus = false
}

}