let requestn = new XMLHttpRequest();

let url = "https://jsonplaceholder.typicode.com/posts";
Request.open("GET", url);

Request.onreadystatechange = function() {
    if (Request.readyState === 4) {
        if (Request.status === 200) {
            console.log(Request.responseText);
        }
    }
}