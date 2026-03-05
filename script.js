let isRegistering = true;

// REGISTER / LOGIN
function authAction() {
  const username = document.getElementById("auth-username").value;
  const password = document.getElementById("auth-password").value;
  const msg = document.getElementById("auth-msg");

  if(username === "" || password === "") {
    msg.style.color = "red";
    msg.textContent = "Please enter both username and password.";
    return;
  }

  if(isRegistering) {
    localStorage.setItem("edu-username", username);
    localStorage.setItem("edu-password", password);
    msg.style.color = "green";
    msg.textContent = "Registration successful! You can now log in.";
    toggleForm();
  } else {
    const storedUsername = localStorage.getItem("edu-username");
    const storedPassword = localStorage.getItem("edu-password");

    if(username === storedUsername && password === storedPassword) {
      document.getElementById("auth-container").style.display = "none";
      document.getElementById("app-container").style.display = "block";
      msg.textContent = "";
    } else {
      msg.style.color = "red";
      msg.textContent = "Incorrect username or password.";
    }
  }
}

function toggleForm() {
  const title = document.getElementById("form-title");
  const button = document.getElementById("auth-button");
  const toggleText = document.getElementById("toggle-text");
  const toggleLink = document.getElementById("toggle-link");
  const msg = document.getElementById("auth-msg");

  isRegistering = !isRegistering;
  msg.textContent = "";

  if(isRegistering) {
    title.textContent = "Register";
    button.textContent = "Register";
    toggleText.textContent = "Already have an account?";
    toggleLink.textContent = "Login";
  } else {
    title.textContent = "Login";
    button.textContent = "Login";
    toggleText.textContent = "Don't have an account?";
    toggleLink.textContent = "Register";
  }
}

function logout() {
  document.getElementById("app-container").style.display = "none";
  document.getElementById("auth-container").style.display = "block";
  document.getElementById("auth-username").value = "";
  document.getElementById("auth-password").value = "";
  document.getElementById("chat-box").innerHTML = "";
  document.getElementById("chat-input").value = "";
}

// CHAT FUNCTION using server API
async function sendMessage() {
  const input = document.getElementById("chat-input");
  const chatBox = document.getElementById("chat-box");
  const message = input.value.trim();
  if(message === "") return;

  // User message
  const userMsg = document.createElement("div");
  userMsg.className = "message user";
  userMsg.textContent = message;
  chatBox.appendChild(userMsg);

  // AI placeholder
  const aiMsg = document.createElement("div");
  aiMsg.className = "message ai";
  aiMsg.textContent = "EduAssist: Thinking...";
  chatBox.appendChild(aiMsg);

  chatBox.scrollTop = chatBox.scrollHeight;
  input.value = "";

  // Send question to server
  try {
    const res = await fetch("http://localhost:3000/ask", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question: message })
    });
    const data = await res.json();
    aiMsg.textContent = "EduAssist: " + data.answer;
    chatBox.scrollTop = chatBox.scrollHeight;
  } catch {
    aiMsg.textContent = "EduAssist: Sorry, something went wrong!";
  }
}
