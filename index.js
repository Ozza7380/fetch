async function getUser(id) {
    try {
        const res = await fetch(`https://dummyjson.com/users/${id}`);

        if (!res.ok) {
            throw new Error(`HTTP ${res.status}`);
        }
        const data = await res.json();

        console.log(data.firstName, data.email, data.phone);

     
    } catch (err) {
        console.error(err.massage)
    }
}

getUser(1)