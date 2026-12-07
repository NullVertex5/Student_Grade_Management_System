//1
let students = [];
let savedData = localStorage.getItem("students");

if (savedData !== null) {
    students = JSON.parse(savedData);
}

//2
function getGrade(marks) {

    if (marks >= 80) {
        return "A+";
    }
    else if (marks >= 70) {
        return "A";
    }
    else if (marks >= 60) {
        return "A-";
    }
    else if (marks >= 50) {
        return "B";
    }
    else if (marks >= 40) {
        return "C";
    }
    else {
        return "F";
    }

}


//3
function saveData() {

    let data = JSON.stringify(students);

    localStorage.setItem("students", data);

}


// 4
function addStudent(event) {

    event.preventDefault();

    // Get input values
    let name = document.getElementById("studentName").value.trim();
    let id = document.getElementById("studentId").value.trim();

    let english = document.getElementById("english").value;
    let math = document.getElementById("math").value;
    let computer = document.getElementById("computer").value;

    let message = document.getElementById("message");

    //empty fields
    if (name === "" || id === "" || english === "" || math === "" || computer === "") {

        message.textContent = "Please fill in all fields.";
        return;

    }

    
    english = Number(english);
    math = Number(math);
    computer = Number(computer);

    
    if (english < 0 || english > 100 ||
        math < 0 || math > 100 ||
        computer < 0 || computer > 100 ||
        !Number.isFinite(english) ||
        !Number.isFinite(math) ||
        !Number.isFinite(computer)) {

        message.textContent = "Marks must be between 0 and 100.";
        return;

    }

    // Check duplicate ID
    let found = false;

    for (let i = 0; i < students.length; i++) {

        if (students[i].id.toLowerCase() === id.toLowerCase()) {
            found = true;
            break;
        }

    }

    if (found === true) {

        message.textContent = "This Student ID already exists.";
        return;

    }

    //  total marks
    let total = english + math + computer;

    // average
    let average = total / 3;

    //  grade
    let grade = getGrade(average);

    // student object
    let student = {
        name: name,
        id: id,
        marks: [english, math, computer],
        total: total,
        average: average,
        grade: grade
    };

    // Add student to array
    students.push(student);

    // save data
    saveData();

    // reset form
    document.getElementById("resultForm").reset();

    // Show msg
    message.textContent = "Student result added successfully!";

        displayStudents();

}


// 5
function displayStudents() {

    let table = document.getElementById("resultTable");

    // clear table
    table.innerHTML = "";

    // get search value
    let search = document.getElementById("searchInput").value.toLowerCase();

    // get selected grade
    let grade = document.getElementById("gradeFilter").value;

    // Loop through students
    students.forEach(function(student) {

        // search by name or ID
        let nameMatch = student.name.toLowerCase().includes(search);

        let idMatch = student.id.toLowerCase().includes(search);

        // check grade
        let gradeMatch = (grade === "All" || student.grade === grade);

        if ((nameMatch || idMatch) && gradeMatch) {

            let row = document.createElement("tr");

            let nameCell = document.createElement("td");
            let idCell = document.createElement("td");
            let totalCell = document.createElement("td");
            let averageCell = document.createElement("td");
            let gradeCell = document.createElement("td");
            let actionCell = document.createElement("td");

            // student information
            nameCell.textContent = student.name;
            idCell.textContent = student.id;
            totalCell.textContent = student.total;
            averageCell.textContent = student.average.toFixed(2);
            gradeCell.textContent = student.grade;

            // delete button
            let deleteButton = document.createElement("button");

            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", function() {

                deleteStudent(student.id);

            });

            // Add button to cell
            actionCell.appendChild(deleteButton);

            // Add cells to row
            row.appendChild(nameCell);
            row.appendChild(idCell);
            row.appendChild(totalCell);
            row.appendChild(averageCell);
            row.appendChild(gradeCell);
            row.appendChild(actionCell);

            // Add row to table
            table.appendChild(row);

        }

    });

    // total marks of all students
    let totalMarks = 0;

    students.forEach(function(student) {

        totalMarks = totalMarks + student.total;

    });

    // Calculate class average
    let classAverage = 0;

    if (students.length > 0) {
        classAverage = totalMarks / (students.length * 3);
    }

    // Show summary
    document.getElementById("summary").textContent =
        "Total Students: " + students.length +
        " | Class Average: " + classAverage.toFixed(2);

}


// 6
    function deleteStudent(id) {

    let confirmDelete = confirm("Are you sure you want to delete?");

    if (confirmDelete === true) {

        let newStudents = [];

        for (let i = 0; i < students.length; i++) {

            if (students[i].id !== id) {

                newStudents.push(students[i]);

            }

        }

        students = newStudents;

        saveData();

        displayStudents();

    }

}


//  7
// Form submit event
document.getElementById("resultForm").addEventListener("submit", addStudent);

// Search
document.getElementById("searchInput").addEventListener("input", displayStudents);

// Grade filter
document.getElementById("gradeFilter").addEventListener("change", displayStudents);


//8

displayStudents();