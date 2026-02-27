function delayName(name, time) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(name);
        }, time);
    });
}
/*
delayName("John", 1500)
    .then(result => {
        console.log(result);
        return delayName("Ed", 2000);
    })
    .then(result => {
        console.log(result);
        return delayName("Jane", 500);
    })
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log("Error:", error);
    });
*/

async function showNames() {
    try {
        const name1 = await delayName("John", 1500);
        console.log(name1);

        const name2 = await delayName("Ed", 2000);
        console.log(name2);

        const name3 = await delayName("Jane", 500);
        console.log(name3);

    } catch (error) {
        console.log("Error:", error);
    }
}

showNames();
