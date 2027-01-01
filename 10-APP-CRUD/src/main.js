

import './style.css'
import { UserApp } from './users/users-app';


document.querySelector('#app').innerHTML = `
  <main>
  <h1 id="app-title"> Hola Mundo </h1>
    <section class="information-card"></section>
  </main>
`;

// setupCounter(document.querySelector('#counter'))

const element = document.querySelector('.information-card');

//
UserApp(element); 

