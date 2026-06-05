// STUDENT SUBMIT
function submitRequest() {
  fetch("http://localhost:5000/api/requests", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: document.getElementById("name").value,
      department: document.getElementById("department").value,
      reason: document.getElementById("reason").value
    })
  })
  .then(res => res.json())
  .then(() => {
    alert("Request submitted successfully");
    document.getElementById("requestForm").reset();
  });
}

// LOAD ADMIN REQUESTS
function loadRequests() {
  fetch("http://localhost:5000/api/requests")
    .then(res => res.json())
    .then(data => {
      const container = document.getElementById("requests");
      container.innerHTML = "";

      if (data.length === 0) {
        container.innerHTML = "<p>No requests found</p>";
        return;
      }

      data.forEach(r => {
        container.innerHTML += `
          <div class="card">
            <h4>${r.name}</h4>
            <p><b>Department:</b> ${r.department}</p>
            <p>${r.reason}</p>
            <p class="status ${r.status.toLowerCase()}">${r.status}</p>
            <button onclick="approve(${r.id})">Approve</button>
            <button onclick="reject(${r.id})" class="danger">Reject</button>
          </div>
        `;
      });
    });
}

function approve(id) {
  fetch(`http://localhost:5000/api/requests/approve/${id}`, {
    method: "PUT"
  }).then(loadRequests);
}

function reject(id) {
  fetch(`http://localhost:5000/api/requests/reject/${id}`, {
    method: "PUT"
  }).then(loadRequests);
}
