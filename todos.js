function getData(url)
{
    return fetch(url)
    .then((responce) => responce.json())
    .catch((error) => console.error('Ошибка сети:'));
}
getData('https://jsonplaceholder.typicode.com/todos').then(todos=>
{
    let filtTodos = todos.filter(todos =>
    {
        if(todos.completed === false)
        {
            return todos;
        }
    });
    console.log(filtTodos)
}
)
