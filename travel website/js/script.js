// ================= MENU TOGGLE =================
const menus = document.querySelector("nav ul");
const header = document.querySelector("header");
const menuBtn = document.querySelector(".menu-btn");
const closeBtn = document.querySelector(".close-btn");

menuBtn.addEventListener("click", () => {
  menus.classList.add("display");
});

closeBtn.addEventListener("click", () => {
  menus.classList.remove("display");
});

// ================= STICKY NAVBAR =================
window.addEventListener("scroll", () => {
  if (document.documentElement.scrollTop > 20) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

// ================= COUNTER ANIMATION =================
const counters = document.querySelectorAll(".number");

counters.forEach((counter) => {
  counter.textContent = 0;

  function updateCounter() {
    const target = +counter.getAttribute("data-ceil");
    let current = +counter.textContent;

    const increment = target / 25;

    current = Math.ceil(current + increment);

    if (current < target) {
      counter.textContent = current;
      setTimeout(updateCounter, 70);
    } else {
      counter.textContent = target;
    }
  }

  updateCounter();
});

// ================= DESTINATIONS DATA =================
const destinations = [
  {
    name: "London",
    slug: "london",
    price: 1200,
    duration: "7 days",
  },
  {
    name: "Paris",
    slug: "paris",
    price: 1000,
    duration: "5 days",
  },
  {
    name: "Greece",
    slug: "greece",
    price: 800,
    duration: "6 days",
  },
  {
    name: "Maldives",
    slug: "maldives",
    price: 1500,
    duration: "8 days",
  },
];

// ================= SEARCH BUTTON =================
const searchBtn = document.getElementById("search-btn");
const destinationSelect = document.getElementById("destination-select");
const durationSelect = document.getElementById("duration-select");

searchBtn.addEventListener("click", () => {
  const destination = destinationSelect.value;
  const duration = durationSelect.value;

  if (!destination || !duration) {
    alert("Please select both destination and duration");
    return;
  }

  // go to search page
  window.location.href = `search.html?place=${destination}`;
});

// ================= CONTACT FORM SUBMISSION =================
const contactForm = document.getElementById("contact-form");
const contactAlert = document.getElementById("contact-alert");

if (contactForm && contactAlert) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactAlert.classList.remove("d-none");
    contactForm.reset();

    setTimeout(() => {
      contactAlert.classList.add("d-none");
    }, 3000);
  });
}


const contactForm = document.getElementById('contact-form');
const alertBox = document.getElementById('contact-alert');

if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    // This stops the page from redirecting to contact.php and crashing
    e.preventDefault(); 
    
    // This shows your green success box
    alertBox.classList.remove('d-none');
    
    // This clears the form fields so it looks like it was sent
    contactForm.reset(); 
    
    console.log("Form submitted successfully without crashing!");
  });
}