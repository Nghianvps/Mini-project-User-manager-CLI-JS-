let users = [
    {id: 1, name: "Nghia", age: 22},
    {id: 2, name: "Nghia2", age: 21},
    {id: 3, name: "Nghia3", age: 25},
];

function showUsers() {
    users.forEach(user => {
        console.log(user);
    });
}

function addUser(name, age) {
    const newUser = {
        id: users.length + 1,
        name: name,
        age: age
    };
    users.push(newUser);

    console.log("User added");
    
}

function findUser(name) {
    const user = users.find(u => u.name === name);

    console.log(user);
}

function deleteUser(id) {
    users = users.filter(user => user.id !== id);
    console.log("User deleted");
}



showUsers();
addUser("Nghia5", 20);
deleteUser("Nghia");
findUser("Nghia2");
showUsers();