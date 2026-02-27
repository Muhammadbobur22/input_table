let users = JSON.parse(localStorage.getItem("users")) || [];
let edit = null ;


const form = document.getElementById("form")
const ism = document.getElementById("ism")
const familiya = document.getElementById("familiya")
const yosh = document.getElementById("yosh")
const hobbi = document.getElementById("hobbi")
const bodyTable = document.getElementById("bodyTable")

renderTable();


form.addEventListener('submit', e =>{
    e.preventDefault();


    const user = {
        ism: ism.value,
        familiya: familiya.value,
        yosh: yosh.value,
        hobbi: hobbi.value,

    };

    if(edit === null){
        users.push(user);

    }
    else{
        users[edit] = user;
        edit = null;
    }
    localStorage.setItem('users',JSON.stringify(users));
    form.reset();
    renderTable();
});

function renderTable(){
    bodyTable.innerHTML = '';

    users.forEach((item, index) => {
        bodyTable.innerHTML += `
        <tr>
        <td>${index + 1}</td>
        <td>${item.ism}</td>
        <td>${item.familiya}</td>
        <td>${item.yosh}</td>
        <td>${item.hobbi}</td>
        <td>
        <button onclick="editUser(${index})">Edit</button>
        <button onclick="deleteUser(${index})">Delete</button>
        </td>
        </tr>
        
        `;
    });
};

function editUser(index){
    ism.value = users[index].ism;
    familiya.value = users[index].familiya;
    yosh.value = users[index].yosh;
    hobbi.value = users[index].hobbi;
    edit = index;
};

function deleteUser(index){
    users.splice(index, 1);

localStorage.setItem("users", JSON.stringify(users))
renderTable ();
}


