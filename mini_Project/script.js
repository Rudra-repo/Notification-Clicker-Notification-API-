const enableBtn = document.getElementById("enableBtn");
const sendBtn = document.getElementById("sendBtn");
const statusText = document.querySelector(".state");

if (!("Notification" in window)) {
  alert("Your browser does not support Notifications!");
} else {
  statusText.textContent = Notification.permission;
}

enableBtn.addEventListener("click", () => {
  Notification.requestPermission().then(permission => {
    statusText.textContent = permission;

    if (permission === "granted") {
      sendBtn.disabled = false;
    } else {
      sendBtn.disabled = true;
      alert("You must enable notifications to send messages!");
    }
  });
});

sendBtn.addEventListener("click", () => {
  new Notification("Hey there!", {
    body: "This is your notification test message!",
  });
});
