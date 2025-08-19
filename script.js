let customerlist = [];

let customerId = 0;

function register() {
    let txtname = document.getElementById("name").value;
    let txtaddress = document.getElementById("address").value;
    let txtsalary = document.getElementById("salary").value;
    let txtpassword = document.getElementById("password").value;
    let confirm = document.getElementById("confirm").value;

    if (txtpassword === confirm) {
        customerlist.push(
            {
                id: customerId++,
                name: txtname,
                address: txtaddress,
                salary: txtsalary,
                password: txtpassword
            }
        );
    }else{
        alert("Check your pasword");
    }

    console.log(customerlist);
}
