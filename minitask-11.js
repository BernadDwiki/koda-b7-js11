function delayName(name, time) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve(name);
        }, time);
    });
}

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
