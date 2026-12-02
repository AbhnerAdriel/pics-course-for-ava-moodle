import {startProject} from '../../assets/js/app.js';
import {renderHome, bindHome} from '../../assets/js/views/home-view.js';

startProject({id: 'home', renderView: renderHome, bindView: bindHome});
