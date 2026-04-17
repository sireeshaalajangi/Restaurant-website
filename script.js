
function toggleMenu(){
  document.getElementById("navLinks").classList.toggle("active");
}

function scrollToContact(){
  document.getElementById("contact").scrollIntoView({behavior:'smooth'});
}

function sendWhatsApp(e){
  e.preventDefault();

  let name = document.getElementById("name").value;
  let date = document.getElementById("date").value;

  let message = `Table Booking:\nName: ${name}\nDate: ${date}`;
  let phone = "91XXXXXXXXXX"; // put your number

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
}

function sendQuickWhatsApp(){
  let phone = "91XXXXXXXXXX";
  let message = "Hello, I want to book a table";

  window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`);
}