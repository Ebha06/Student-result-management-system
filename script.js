let students = JSON.parse(localStorage.getItem("students")) || [];

function getGrade(average) {
  if (average >= 80) {
    return "A+";
  } else if (average >= 70) {
    return "A";
  } else if (average >= 60) {
    return "A-";
  } else if (average >= 50) {
    return "B";
  } else if (average >= 40) {
    return "C";
  } else {
    return "F";
  }
}
function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}
function addStudent(event) {
  event.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const id = document.getElementById("studentId").value.trim();
  const englishValue = document.getElementById("english").value;
  const mathValue = document.getElementById("math").value;
  const computerValue = document.getElementById("computer").value;
  const message = document.getElementById("message");

  if (
    name === "" ||
    id === "" ||
    englishValue === "" ||
    mathValue === "" ||
    computerValue === ""
  ) {
    message.textContent = "Please fill in all fields.";
    return;
  }
  const english = Number(englishValue);
  const math = Number(mathValue);
  const computer = Number(computerValue);
if(
    !Number.isFinite(english) || english < 0 || english > 100 ||
    !Number.isFinite(math) || math < 0 || math > 100 ||
    !Number.isFinite(computer) || computer < 0 || computer > 100
  ) {
    message.textContent = "Marks must be between 0 and 100.";
    return;
  }
  const existingStudent = students.find(
    (student) => student.id.toLowerCase() === id.toLowerCase()
  );
  if (existingStudent) {
    message.textContent = "This Student ID already exists.";
    return;
  }
  const marks = [english, math, computer];
  const total = marks.reduce((sum, mark) => sum + mark, 0);
  const average = total / marks.length;
  const grade = getGrade(average);
  const student = {
    name: name,
    id: id,
    marks: marks,
    total: total,
    average: average,
    grade: grade
  };
  students.push(student);
  saveData();
  document.getElementById("resultForm").reset();
  message.textContent = "Student result added successfully!";
  displayStudents();
}
function displayStudents() {
  const resultTable = document.getElementById("resultTable");
  resultTable.innerHTML = "";
  const searchText = document.getElementById("searchInput").value.toLowerCase();

  const selectedGrade = document.getElementById("gradeFilter").value;

  const filteredStudents = students.filter(function (student) {
    const matchesSearch =
      student.name.toLowerCase().includes(searchText) ||
      student.id.toLowerCase().includes(searchText);

    const matchesGrade =
      selectedGrade === "All" || student.grade === selectedGrade;

    return matchesSearch && matchesGrade;
  });

  filteredStudents.forEach(function (student) {
    const row = document.createElement("tr");

    const nameCell = document.createElement("td");
    const idCell = document.createElement("td");
    const totalCell = document.createElement("td");
    const averageCell = document.createElement("td");
    const gradeCell = document.createElement("td");
    const actionCell = document.createElement("td");

    nameCell.textContent = student.name;
    idCell.textContent = student.id;
    totalCell.textContent = student.total;
    averageCell.textContent = student.average.toFixed(2);
    gradeCell.textContent = student.grade;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.addEventListener("click", function () {
      deleteStudent(student.id);
    });
    actionCell.appendChild(deleteBtn);
    row.appendChild(nameCell);
    row.appendChild(idCell);
    row.appendChild(totalCell);
    row.appendChild(averageCell);
    row.appendChild(gradeCell);
    row.appendChild(actionCell);
    resultTable.appendChild(row);
  });

  const totalOfAllMarks = students.reduce(
    (sum, student) => sum + student.total,
    0
  );
  const classAverage =
    students.length === 0 ? 0 : totalOfAllMarks / (students.length * 3);
  document.getElementById("summary").textContent =
    "Total Students: " + students.length +
    " | Class Average: " + classAverage.toFixed(2);
}

function deleteStudent(id) {
  
  const student = students.find((s) => s.id === id);
  if (!student) {
    return;
  }

  const confirmed = confirm("Delete result of " + student.name + "?");
  if (confirmed) {
    students = students.filter((s) => s.id !== id);
    saveData();
    displayStudents();
  }
}

const resultForm = document.getElementById("resultForm");
resultForm.addEventListener("submit", addStudent);

const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", displayStudents);
const gradeFilter = document.getElementById("gradeFilter");
gradeFilter.addEventListener("change", displayStudents);

displayStudents();