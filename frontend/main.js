import 'core-js/stable';
import 'regenerator-runtime/runtime';
import login from './assets/js/loginPage'
import './assets/css/style.css'
//import './assets/css/style.css';

const page = document.body.dataset.page;
switch (page) {

    case 'login':
        console.log('você está no login')
        login();

    case 'home':
        console.log('você está na página inicial')

}




