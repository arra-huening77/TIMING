const text= "Select your exam date or deadline";
const container= document.getElementById("type");
let index= 0;

function type(){
  if(index< text.length){
    container.textContent += text.charAt(index);
    index++;
    setTimeout(type, 100);

  }else{
      setTimeout(()=>{
        container.textContent =""
        index= 0;
        type();

      },2000)
  }
}
type();


let input= document.getElementById("calendar");
let loginSection= document.getElementById(".login")
let deadlineSection = document.getElementById(".deadline");


function login() {
  const username = document.getElementById("username").value;
  if (username.trim()) {
    localStorage.setItem("loggedInUser", username);

    fetch(`http://localhost:3000/get-deadline/${username}`)
      .then(res => {
        if (!res.ok) throw new Error("No deadline found");
        return res.json();
      })
      .then(data => {
        input.value = data.deadline;
        displayRemainingDays(data.deadline);
        loginSection.style.display = "none";
        deadlineSection.style.display = "block";
      })
      .catch(() => {
        loginSection.style.display = "none";
        deadlineSection.style.display = "block";
        document.getElementById("res").textContent = "Please select your deadline date.";
      });
  }
}

input.addEventListener("change", () => {
  const username = localStorage.getItem("loggedInUser");
  const selectedDate = input.value;

  fetch('http://localhost:3000/save-deadline', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, deadline: selectedDate })
  });

  displayRemainingDays(selectedDate);
});


window.addEventListener("load", () => {
  const user = localStorage.getItem("loggedInUser");
  const savedDate = localStorage.getItem("selectedDate");

  if (user) {
    loginSection.style.display = "none";
    deadlineSection.style.display = "block";

    if (savedDate) {
      input.value = savedDate;
      displayRemainingDays(savedDate); // ✅ This ensures the result appears
    } else {
      document.getElementById("res").textContent = "Please select your deadline date.";
    }
  } else {
    loginSection.style.display = "block";
    deadlineSection.style.display = "none";
  }
});


input.addEventListener("change", () => {
  const selectedDate = input.value;
  localStorage.setItem("selectedDate", selectedDate);
  displayRemainingDays(selectedDate);
});

// Manual trigger
function start() {
  const selectedDate = input.value;
  localStorage.setItem("selectedDate", selectedDate);
  displayRemainingDays(selectedDate);
}
function displayRemainingDays(dateStr) {
  const inputDate = new Date(dateStr);
  const today = new Date();

  inputDate.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const timeDiff = inputDate - today;
  const dayDiff = Math.ceil(timeDiff / (1000 * 60 * 60 * 24));

  const result = document.getElementById("res");
  if (dayDiff > 0) {
    result.textContent = `${dayDiff} days remaining, FIGHTING!!`;
  } else if (dayDiff === 0) {
    result.textContent = "Today is the day! DO YOUR BEST. Believe in yourself";
  } else {
    result.textContent = "Late?";
  }
}