
let students = JSON.parse(localStorage.getItem("students")) || [];

// Default student entry
if (!students.some(s => s.roll === "63")) {
    students.push({
        name: "Akshata Zolekar",
        roll: "63",
        mobile: "9876543210"
    });
}

const form = document.getElementById("studentForm");
const list = document.getElementById("studentList");

// Save student data
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display student records
function displayStudents(data = students) {

    list.innerHTML = "";

    if (data.length === 0) {
        list.innerHTML = `
            <tr>
                <td colspan="4" class="empty">
                    No students found!
                </td>
            </tr>
        `;
    }

    data.forEach(student => {

        let row = document.createElement("tr");

        [student.roll, student.name, student.mobile].forEach(value => {

            let cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);

        });

        let action = document.createElement("td");

        let btn = document.createElement("button");
        btn.textContent = "Delete";
        btn.className = "delete-btn";

        btn.onclick = function() {
            deleteStudent(student.roll);
        };

        action.appendChild(btn);
        row.appendChild(action);

        list.appendChild(row);

    });

    document.getElementById("total").textContent =
        "Total Students: " + students.length;
}

// Add student
form.addEventListener("submit", function(e) {

    e.preventDefault();

    let student = {
        name: document.getElementById("name").value.trim(),
        roll: document.getElementById("roll").value.trim(),
        mobile: document.getElementById("mobile").value.trim()
    };

    if (students.some(s =>
        s.roll.toLowerCase() === student.roll.toLowerCase()
    )) {
        alert("Roll Number Already Exists!");
        return;
    }

    students.push(student);

    saveData();
    displayStudents();

    form.reset();

    alert("Student Added Successfully!");

});

// Delete student
function deleteStudent(roll) {

    if (confirm("Are you sure you want to delete?")) {

        students = students.filter(s => s.roll !== roll);

        saveData();
        displayStudents();

    }
}

// Search student
document.getElementById("search").addEventListener("input", function() {

    let value = this.value.toLowerCase();

    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(value) ||
        s.roll.toLowerCase().includes(value) ||
        s.mobile.includes(value)
    );

    displayStudents(filtered);

});

// Save default entry and show records
saveData();
displayStudents();
