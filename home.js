const roles = ["Cloud Computing professional"];
let roleIndex = 0;
let charIndex = 0;
let typing = true;

function typeRole() {
  const roleElement = document.getElementById("role");
  const currentRole = roles[roleIndex];

  if (typing) {
    roleElement.textContent = currentRole.substring(0, charIndex++);
    if (charIndex > currentRole.length) {
      typing = false;
      setTimeout(typeRole, 1000);
    } else {
      setTimeout(typeRole, 150);
    }
  } else {
    roleElement.textContent = currentRole.substring(0, charIndex--);
    if (charIndex < 0) {
      typing = true;
      roleIndex = (roleIndex + 1) % roles.length;
      setTimeout(typeRole, 500);
    } else {
      setTimeout(typeRole, 100);
    }
  }
}

document.addEventListener("DOMContentLoaded", typeRole);
