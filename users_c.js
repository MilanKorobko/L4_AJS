function getData(url) {
    return fetch(url)
        .then((responce) => responce.json())
        .catch((error) => console.error('Ошибка сети:'));
}
let users = await getData('https://jsonplaceholder.typicode.com/users');
if (users) {
    let filtUsers = users.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
    }));
    console.log(filtUsers);
}
