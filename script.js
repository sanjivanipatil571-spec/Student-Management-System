var count = 0;
var students = []; 
var global_id;
function addStudent(){

    const nameValue = document.getElementById('name').value;
    const rollnoValue = document.getElementById('rollno').value;
    const phonenoValue = document.getElementById('phoneno').value;
    const emailValue = document.getElementById('email').value;
    const ageValue = document.getElementById('age').value;
    const monthlypresentValue = document.getElementById('monthlypresent').value;
    const defaulterValue = document.getElementById('defaulter').value;
    const degreeValue = document.getElementById('degree').value;

    if(document.querySelector("#submit").innerText == "Edit Student"){
        console.log("this will edit and not add");
        console.log(global_id);
        let index;

        for (let i = 0; i < students.length; i++) {
            if (students[i]['ID'] == global_id) {
                index=i;
                break;
            }
        }

        let studentobj = students[index];

        studentobj['name'] = nameValue;
        studentobj['rollno'] = rollnoValue;
        studentobj['phoneno'] = phonenoValue;
        studentobj['email'] = emailValue;
        studentobj['monthlypresent'] = monthlypresentValue;
        studentobj['age'] = ageValue;
        studentobj['defaulter'] = defaulterValue;
        studentobj['degree'] = degreeValue;

        students[index] = studentobj;

        showTable();
        document.querySelector("#submit").innerHTML = "Add Student";

            document.getElementById('name').value="";
            document.getElementById('rollno').value="";
            document.getElementById('phoneno').value="";
            document.getElementById('email').value="";
            document.getElementById('monthlypresent').value="";
            document.getElementById('monthlypresent').value="";
            document.getElementById('defaulter').value="";
            document.getElementById('degree').value="";

     return;

    }
    if(nameValue=='' ||rollnoValue=='' ||phonenoValue=='' || emailValue=='' || ageValue=='' || monthlypresentValue =='' ||  defaulterValue=='' ||degreeValue==""){
        alert("All fields are required!")
        return;
    }
    count++;

    students.push({
        ID:count,
        name:nameValue,
        rollno:rollnoValue,
        phoneno:phonenoValue,
        email:emailValue,
        age:ageValue,
        monthlypresent:monthlypresentValue,
        defaulter:defaulterValue,
        degree:degreeValue
    });


    document.getElementById('name').value="";
    document.getElementById('rollno').value="";
    document.getElementById('phoneno').value="";
    document.getElementById('email').value="";
    document.getElementById('age').value="";
    document.getElementById('monthlypresent').value="";
    document.getElementById('defaulter').value="";
    document.getElementById('degree').value="";
    console.log(students);
    showTable();
}


function showTable(){
    const table = document.getElementById('tbody');
    while (table.hasChildNodes()) {
        table.removeChild(table.firstChild);
    }

    table.value="";
    students.forEach((student)=>{

        const row = document.createElement("tr");
        var keys=Object.keys(student);

        var id = document.createElement('td');
        const name = document.createElement('td');
        const rollno = document.createElement('td')
        const phoneno = document.createElement('td');
        const email = document.createElement('td');
        const age = document.createElement('td');
        const monthlypresent = document.createElement('td');
        const defaulter = document.createElement('td');
        const degree = document.createElement('td');

        keys.forEach((key)=>{
            if(key=='ID'){
                id.innerHTML = student[key];
            }
            else if(key=='name'){
                name.innerHTML = student[key];
            }
            else if(key=='rollno'){
                rollno.innerHTML = student[key];
            }
            else if(key=='phoneno'){
                phoneno.innerHTML = student[key];
            }
            else if(key=='email'){
                email.innerHTML = student[key];
            }
            else if(key=='age'){
                age.innerHTML = student[key];
            }
            else if(key=='monthlypresent'){  
                monthlypresent.innerHTML = student[key];
            }
            else if(key=='defaulter'){
                defaulter.innerHTML = student[key];
            }
            else
            degree.innerHTML = `<div class='degree'><div>${student[key]}</div> <div class="icons"><a onClick="edit(${student['ID']})" class='fa'>&#xf044;</a> <a onClick="del(${student['ID']})" class='fa'>&#xf1f8;</a> </div></div> `;

            row.appendChild(id);
            row.appendChild(name);
            row.appendChild(rollno);
            row.appendChild(phoneno);
            row.appendChild(email);
            row.appendChild(age);
            row.appendChild(monthlypresent);
            row.appendChild(defaulter);
            row.appendChild(degree);       
        })

        table.appendChild(row);
    })
}

function search(){
  var input, filter, table, tr, td, i, txtValue,txtValue1,txtValue2;
  input = document.getElementById("search");
  filter = input.value.toUpperCase();
  table = document.getElementById("tbody");
  tr = table.getElementsByTagName("tr");


  for (i = 0; i < tr.length; i++) {
    td = tr[i].getElementsByTagName("td")[1];
    td1 = tr[i].getElementsByTagName("td")[2];
    td2 = tr[i].getElementsByTagName("td")[5];
    if (td || td1 || td2) {
      txtValue = td.textContent || td.innerText;
      txtValue1 = td1.textContent || td1.innerText;
      txtValue2 = td2.textContent || td2.innerText;
      if (txtValue.toUpperCase().indexOf(filter) > -1 || txtValue1.toUpperCase().indexOf(filter) > -1 || txtValue2.toUpperCase().indexOf(filter) > -1) {
        tr[i].style.display = "";
      } else {
        tr[i].style.display = "none";
      }
    }
  }
}


function edit(id) {
    let student;
    console.log(id);
    for (let i = 0; i < students.length; i++) {
        if (students[i]['ID'] == id) {
            student = students[i];
            break;
        }
    }

    document.querySelector("#name").value = student['name'];
    document.querySelector("#rollno").value = student['rollno'];
    document.querySelector("#phoneno").value = student['phoneno'];
    document.querySelector("#email").value = student['email'];
    document.querySelector("#monthlypresent").value = student['monthlypresent'];
    document.querySelector("#age").value = student['age'];
    document.querySelector("#defaulter").value = student['defaulter'];
    document.querySelector("#degree").value = student['degree'];

    document.getElementById("submit").innerText = "Edit Student";

    global_id=id;
}

function del(id){
    students.forEach((student,index) => {
        if(student['ID']==id){
            students.splice(index,1);
            showTable();
        }
    })
}