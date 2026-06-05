const express = require("express");
const fs = require("fs");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const FILE = "./data.json";

// create file if not exists
if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, "[]");
}

// student submits request
app.post("/submit", (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    data.push({
        id: Date.now(),
        ...req.body,
        status: "Pending",
        remark: ""
    });
    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
    res.send({ message: "Request submitted" });
});

// student dashboard
app.get("/my-requests", (req, res) => {
    const email = req.query.email;
    const data = JSON.parse(fs.readFileSync(FILE));
    res.send(data.filter(r => r.email === email));
});

// admin view all
app.get("/all-requests", (req, res) => {
    const data = JSON.parse(fs.readFileSync(FILE));
    res.send(data);
});

// admin approve / reject
app.post("/update", (req, res) => {
    const { id, status, remark } = req.body;
    const data = JSON.parse(fs.readFileSync(FILE));

    const reqIndex = data.findIndex(r => r.id === id);
    if (reqIndex !== -1) {
        data[reqIndex].status = status;
        data[reqIndex].remark = remark;
    }

    fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
    res.send({ message: "Updated" });
});

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
