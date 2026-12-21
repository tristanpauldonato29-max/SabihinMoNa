let hasMessages = false;

function sendMessage() {
  let category = document.getElementById("category").value;
  let message = document.getElementById("message").value;
  let notice = document.getElementById("notice");
  let list = document.getElementById("messageList");

  if (message == "") {
    alert("Please type a message first.");
    return false;
  }

  if (hasMessages == false) {
    list.innerHTML = "";
    hasMessages = true;
  }

  list.innerHTML =
    "<div class='message-card'>" +
    "<b>[" + category + "]</b>" +
    "<p>" + message + "</p>" +
    "</div>" +
    list.innerHTML;

  document.getElementById("message").value = "";
  notice.innerHTML = "Message sent!";

  return false;
}

function clearMessages() {
  let list = document.getElementById("messageList");
  let notice = document.getElementById("notice");

  list.innerHTML = "<p>No messages yet.</p>";
  notice.innerHTML = "";
  hasMessages = false;
}

document.getElementById("messageForm").onsubmit = sendMessage;
document.getElementById("clearBtn").onclick = clearMessages;
