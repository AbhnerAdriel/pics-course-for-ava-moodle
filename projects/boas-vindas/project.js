import {startProject} from '../../assets/js/app.js';
import {welcomeUnit} from './content.js';
import {renderUnit} from '../../assets/js/views/unit-view.js';

startProject({id: 'boas-vindas', unit: welcomeUnit, renderView: renderUnit});
