function getData(url, callback) {
    return fetch(url).then(responce => responce.json())
        .then(data => callback(null, data))
        .catch(error => callback(error));
}
getData('https://jsonplaceholder.typicode.com/comments', (error, posts) => {
    if (error) {
        console.log("Произошла ошибка!");
        return;
    }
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
});
