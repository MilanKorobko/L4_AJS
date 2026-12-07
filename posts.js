function getData(url, callback)
{
    return fetch(url).then(response => response.json())
    .then(data => callback(null, data))
    .catch(error => callback(error));
}
getData('https://jsonplaceholder.typicode.com/posts', (error, posts) => 
    {
        if(error)
        {
            console.log("Произошла ошибка!");
            return;
        }
        posts.sort((a, b) => b.title.length - a.title.length);
        console.log(posts);
})
