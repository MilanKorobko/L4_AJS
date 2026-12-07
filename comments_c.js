async function getDate(url) {
    let response = await fetch(url);
    if (!response.ok) {
        console.log("Произошла ошибка!");
    }
    return await response.json();
}
let posts = await getData('https://jsonplaceholder.typicode.com/comments');
if (posts) {
    posts.sort((a, b) => {
        let sumUniA = getNameWeight(a.name);
        let sumUniB = getNameWeight(b.name);
        if (sumUniA > sumUniB) {
            return 1;
        }
        if (sumUniA < b.sumUniB) {
            return -1;
        }
        return 0;
    });
    console.log(posts);
}
