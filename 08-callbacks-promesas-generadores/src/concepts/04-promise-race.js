
/** @param {HTMLDivElement} element */   

export const promiseRaceComponent = (element) => {
    
    element.innerHTML = `LOADING...`

    const renderValue = (value) => {
        element.innerHTML = value;
    };

    Promise.race([
        slowPromise(),
        slowPromise2(),
        slowPromise3()
    ]).then( value => renderValue(value) )
};


const slowPromise = () => new Promise(resolve => {
    setTimeout(() => {
        resolve('Slow Promise')
    }, 2000);
});

const slowPromise2 = () => new Promise(resolve => {
    setTimeout(() => {
        resolve('Medium Promise')
    }, 1500);
});

const slowPromise3 = () => new Promise(resolve => {
    setTimeout(() => {
        resolve('Fast Promise')
    }, 1000);
});


