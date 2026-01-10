async function fetchData() {
    const respons = await fetch('https://jsonplaceholder.typicode.com/users') ;
    const data = await respons.json();
    console.log(data);
    return data;
}
fetchData();
