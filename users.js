function getData(url) {
    return fetch(url)
        .then((responce) => responce.json())
        .catch((error) => console.error('Ошибка сети:'));
}
getData('https://jsonplaceholder.typicode.com/users').then(users => 
{
    let filtUser = users.map(user =>
    {
        return {
            id: user.id,
            name: user.name,
            username: user.username,
            email: user.email,
            phone: user.phone
        };
    });
    console.log(filtUser)
})


