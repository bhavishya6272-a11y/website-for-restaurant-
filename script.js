// Mobile Menu Toggle
const toggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
toggle.addEventListener("click", ()=> navLinks.classList.toggle("show"));

// Initialize AOS
AOS.init({ duration: 900 });

// Lightbox
const galleryImages = [
  "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzw7PmciIlRilf8vKWn9sQAKo5sg9K82dnGZUMmh_MX4iTds0TfuKQsk90z7nuQIJF9sP-WrAGC5bqwoaQ90sI7avNPKxNLptgxeSwXIA4ZflZQ2Ue-Gv6ibcWSelMGQWarLTwHBw=w215-h280-p-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwRsmtPBcYZL17nCqcEU1fksErPqwHLKuB7PNRGxlB7zGGw362YZcB69tl2loCgJu1ZfGwtjPT5TvBDeRBsIS0IkZI1FQaTGQLbDrPO_6AkNIwbUfSujgHicgjgtYnVA3N4PpsV=w215-h280-p-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyJqh6FlRiZlDnsO2m5WGwWCkHygL9uV2H-E7mJ5DiuqKpCdStC2VfAa4KpO3HqYG4d7p_cgoh8dk3wkNlTzYWww7LCqM7xEyQ-tNmZCQYFd8h_HIxRMAdr7TOs9jfFb-GlCu9I=w215-h280-p-k-no",
  "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSzaWdwi6bpWrkAg6NDxu43m05Alr--liT1eF7DMsDhw7a_sfCmhWNAK8NWvRn9dfo1SakuJbRUXsKWw769dYGakctAGj811YNH7FlbgaepaJoI9zLdQybH8eLzfPYAR1GmRN48=w215-h280-p-k-no"
];

function openLightbox(index){
  const lb = document.getElementById("lightbox");
  const img = document.getElementById("lightbox-image");
  img.src = galleryImages[index];
  lb.classList.add("active");
}

function closeLightbox(){
  document.getElementById("lightbox").classList.remove("active");
}

// Reservation Form Logic
const form = document.getElementById("reserveForm");
const msg = document.getElementById("reserveMsg");
form.addEventListener("submit", e=>{
  e.preventDefault();
  msg.textContent="Thank you! Your reservation request has been sent.";
  form.reset();
});
