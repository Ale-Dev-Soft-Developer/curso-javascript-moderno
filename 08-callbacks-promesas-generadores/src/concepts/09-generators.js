
/** @param {HTMLDivElement} element */   


export const generatorFunctionsComponent = (element) => {
    // const valores = myFirstFunction()
    // console.log(valores.next()); //value: 'primer valor', done:'False'
    // console.log(valores.next()); //value: 'Segundo valor' ,done:'False'
    // console.log(valores.next()); //value: 'tercer valor', done:'False'
    // console.log(valores.next()); //value: ''Ya no hay mas valores'', done:'true'
    
    const genId = idGenerator();

    const button = document.createElement('button');
    button.innerText = 'Touch Me';
    element.append(button);

    const renderButton = () => {
        const {value} = genId.next();
        button.innerText = `Click ${value}`
    }

    button.addEventListener('click', renderButton);
    
    
    
    
};

// Loop infinito
function* idGenerator() {
    let currentId = 0;
    while (true) {
        yield ++ currentId;
    };
};



function* myFirstFunction() {
    
    yield 'Primer valor';
    yield 'Segundo valor';
    yield 'Tercer valor';
    
    return 'Ya no hay mas valores';
};
