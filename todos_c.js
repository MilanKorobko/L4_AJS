function getData(url) {
    return fetch(url)
        .then((responce) => responce.json())
        .catch((error) => console.error('Ошибка сети'));
}
let todos = await getData('https://jsonplaceholder.typicode.com/todos');
if (todos) {
    let filtTodos = todos.filter(todos => {
        if (todos.completed === false) {
            return true;
        }
    });
    console.log(filtTodos)
}
