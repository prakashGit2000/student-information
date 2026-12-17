const sf=document.getElementById('student_form');
const msg=document.getElementById('message');

sf.addEventListener('submit',async (e)=>{
    e.preventDefault();
    const name=document.getElementById('name').value;
    const email=document.getElementById('email').value;
    const department=document.getElementById('department').value;
    const phone=document.getElementById('phone').value;
   const student_data={name,email,department,phone};

   try{
    const response=await fetch('/students',{
        method:'POST',
        headers:{
            'Content-Type': 'application/json'
        },
        body:JSON.stringify(student_data)
    });
    const result=await response.json();
    if(response.ok){
        msg.textContent='Student added successfully!';
        msg.style.color='green';
   } else {
    msg.textContent = 'Error adding student.';
    msg.style.color = 'red';
}

if (response.ok) {
    sf.reset();
}
   }
  catch(error){
   msg.textContent = error.message;
msg.style.color = 'red';

        console.error(error);
  }


});







function searchStudent() {

    const search = document.getElementById('search').value;

    if (search.trim() === '') {
        alert('Please enter department');
        return;
    }

    fetch(`http://localhost:3000/search?search=${encodeURIComponent(search)}`)

        .then(response => response.json())

        .then(data => {

            let table = `
                <table border="1" cellpadding="10" cellspacing="0">

                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Department</th>
                        <th>Phone</th>
                    </tr>
            `;

            if (data.length === 0) {
                document.getElementById('result').innerHTML =
                    'No students found';
                return;
            }

            data.forEach(student => {

                table += `
                    <tr>
                        <td>${student.id}</td>
                        <td>${student.name}</td>
                        <td>${student.email}</td>
                        <td>${student.department}</td>
                        <td>${student.phone}</td>
                    </tr>
                `;

            });

            table += `</table>`;

            document.getElementById('result').innerHTML = table;

        })

        .catch(error => {
            console.log(error);
            document.getElementById('result').innerHTML =
                'Error fetching student records';
        });
}