const slider = document.getElementById("slider");
const display = document.getElementById("userDisplay");
const toggle = document.getElementById("toggle");

const step1 = document.getElementById("step1");
const step2 = document.getElementById("step2");

const teamPrice = document.getElementById("teamPrice");

const summary = document.getElementById("summary");
const summaryText = document.getElementById("summaryText");

let users = localStorage.getItem("users") || 20;
let yearly = localStorage.getItem("yearly") === "true";
let selectedPlan = localStorage.getItem("plan") || null;

slider.value = users;
toggle.checked = yearly;

function updateUI() {

display.innerText = `${users} Users`;

let price = yearly ? 24 : 30;
let total = users * price;

teamPrice.innerText = `$${total}`;

if(selectedPlan){
summary.classList.remove("hidden");
summaryText.innerText = `${selectedPlan} - ${users} users - $${total}`;
}

localStorage.setItem("users", users);
localStorage.setItem("yearly", yearly);
}

slider.addEventListener("input", e=>{
users = e.target.value;
updateUI();
});

toggle.addEventListener("change", e=>{
yearly = e.target.checked;
updateUI();
});

document.getElementById("nextBtn").onclick = ()=>{
step1.classList.add("hidden");
step2.classList.remove("hidden");
};

document.getElementById("backBtn").onclick = ()=>{
step2.classList.add("hidden");
step1.classList.remove("hidden");
};

document.getElementById("teamCard").onclick = ()=>{
selectedPlan = "Team";
updateUI();
};

document.getElementById("enterpriseCard").onclick = ()=>{
selectedPlan = "Enterprise";
updateUI();
};

document.getElementById("compareBtn").onclick = ()=>{
document.getElementById("modal").classList.remove("hidden");
};

document.getElementById("closeModal").onclick = ()=>{
document.getElementById("modal").classList.add("hidden");
};

document.getElementById("checkout").onclick = ()=>{
console.log({
users,
yearly,
selectedPlan,
timestamp: Date.now()
});
};

updateUI();