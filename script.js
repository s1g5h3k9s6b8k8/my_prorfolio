const roles = ["Full Stack Developer", "Web Application Builder", "Continuous Learner"];
let roleIndex = 0, charIndex = roles[0].length, deleting = false;
const roleEl = document.getElementById("typed-role");
function typeLoop(){
  const current = roles[roleIndex];
  if(!deleting){charIndex++;roleEl.textContent=current.slice(0,charIndex);if(charIndex>=current.length){deleting=true;setTimeout(typeLoop,1500);return;}}
  else{charIndex--;roleEl.textContent=current.slice(0,charIndex);if(charIndex<=0){deleting=false;roleIndex=(roleIndex+1)%roles.length;}}
  setTimeout(typeLoop,deleting?45:85);
}
setTimeout(typeLoop,1800);
document.getElementById("year").textContent=new Date().getFullYear();

const menu=document.querySelector(".menu-toggle"), nav=document.querySelector(".nav-links");
menu.addEventListener("click",()=>{const open=nav.classList.toggle("open");menu.setAttribute("aria-expanded",String(open));});
nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menu.setAttribute("aria-expanded","false");}));

const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target);}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));

const projects={
  library:{title:"Library Sitting Management System",description:"A MERN stack full-stack platform designed to support library operations. Its modules cover authentication, seat allocation, shift management, student management and payments.",stack:["MongoDB","Express.js","React.js","Node.js"]},
  global:{title:"Global Insights",description:"A responsive MERN stack web application that integrates REST APIs to present information through a clean, accessible interface.",stack:["MongoDB","Express.js","React.js","Node.js","REST APIs"]},
  petrol:{title:"Petrol Station Management System",description:"A PHP and MySQL application with billing, inventory and customer management modules.",stack:["PHP","MySQL","HTML","CSS"]}
};
const projectModal=document.getElementById("project-modal"), contactModal=document.getElementById("contact-modal");
function openModal(modal){modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";}
function closeModal(modal){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";}
document.querySelectorAll("[data-project]").forEach(btn=>btn.addEventListener("click",()=>{const p=projects[btn.dataset.project];document.getElementById("modal-title").textContent=p.title;document.getElementById("modal-description").textContent=p.description;document.getElementById("modal-stack").innerHTML=p.stack.map(s=>`<span>${s}</span>`).join("");openModal(projectModal);}));
document.querySelectorAll("[data-modal]").forEach(btn=>btn.addEventListener("click",()=>openModal(document.getElementById(btn.dataset.modal))));
document.querySelectorAll(".modal-close").forEach(btn=>btn.addEventListener("click",()=>closeModal(btn.closest(".modal-backdrop"))));
document.querySelectorAll(".modal-backdrop").forEach(backdrop=>backdrop.addEventListener("click",e=>{if(e.target===backdrop)closeModal(backdrop);}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")document.querySelectorAll(".modal-backdrop.open").forEach(closeModal);});
const backTop=document.querySelector(".back-top");
window.addEventListener("scroll",()=>backTop.classList.toggle("visible",window.scrollY>500));
backTop.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));
