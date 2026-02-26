
let students = [];

// REGISTER STUDENT
document.getElementById("studentForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let id = document.getElementById("id").value;
    let age = document.getElementById("age").value;
    let gender = document.getElementById("gender").value;
    let form = document.getElementById("form").value;

    // validation
    if(name === "" || id === "" || age === "" || gender === "" || form === ""){
        alert("Please fill all fields");
        return;
    }

    // check unique ID
    if(students.some(student => student.id === id)){
        alert("Student ID must be unique!");
        return;
    }

    let student = {
        id:id,
        name:name,
        age:age,
        gender:gender,
        form:parseInt(form),
        performance:[]
    };

    students.push(student);
    displayStudents();
    this.reset();
});

// ADD PERFORMANCE
document.getElementById("performanceForm").addEventListener("submit", function(e){
    e.preventDefault();

    let id = document.getElementById("perfId").value;
    let student = students.find(stu => stu.id === id);

    if(!student){
        alert("Student not found!");
        return;
    }

    let performance = {
        form: student.form,
        subjects:{
            math: parseInt(document.getElementById("math").value) || 0,
            english: parseInt(document.getElementById("english").value) || 0,
            science: parseInt(document.getElementById("science").value) || 0,
            social: parseInt(document.getElementById("social").value) || 0
        }
    };

    student.performance.push(performance);
    alert("Performance Saved!");
    this.reset();
    displayStudents();
});

// CALCULATE AVERAGE
function calculateAverage(student){
    if(student.performance.length === 0) return 0;

    let total = 0;
    let count = 0;

    student.performance.forEach(p=>{
        total += p.subjects.math + p.subjects.english + p.subjects.science + p.subjects.social;
        count += 4;
    });

    return (total / count).toFixed(2);
}

// DISPLAY STUDENTS
function displayStudents(){
    let table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach((student,index)=>{
        table.innerHTML += `
        <tr>
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>Form ${student.form}</td>
            <td>${calculateAverage(student)}</td>
            <td>
                <button onclick="deleteStudent(${index})">Delete</button>
                <button onclick="promoteStudent(${index})">Promote</button>
            </td>
        </tr>
        `;
    });
}

// DELETE STUDENT
function deleteStudent(index){
    students.splice(index,1);
    displayStudents();
}

// PROMOTE STUDENT
function promoteStudent(index){
    if(students[index].form < 4){
        students[index].form++;
        alert("Student Promoted!");
    } else {
        alert("Student already in Form 4");
    }
    displayStudents();
}