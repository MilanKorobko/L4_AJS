async function getDate(url) {
    let response = await fetch(url);
    if (!response.ok) {
        console.log("Произошла ошибка!");
    }
    return await response.json();
}
let posts = await getData('https://jsonplaceholder.typicode.com/posts');
if(posts)
{
    posts.sort((a, b) => b.title.length - a.title.length);
    console.log(posts);
}
