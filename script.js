let customerlist = [];

let customerId = 0;

function register() {
    let txtname = document.getElementById("name").value;
    let txtaddress = document.getElementById("address").value;
    let txtsalary = document.getElementById("salary").value;
    let txtpassword = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    if (txtpassword === confirm) {
        customerlist(
            {
                id: customerId++,
                name: txtname,
                address: txtaddress,
                salary: txtsalary,
            }
        )
    }else{
        alert("Check your pasword");
    }
}

function loadTable(){
    let customerTable = document.getElementById("customerTable");

    let body = `
        <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Address</th>
            <th>Salary</th>
        </tr>
    `;

    for (let customer of customerlist){
        let row = customerTable.insertRow(-1);
        row.insertCell(0).textContent = customer.id;
        row.insertCell(1).textContent = customer.name;
        row.insertCell(2).textContent = customer.address;
        row.insertCell(3).textContent = customer.salary;
    }

    
}
