import {startProject} from '../../assets/js/app.js';
import {introductionUnit} from './content.js';
import {renderUnit} from '../../assets/js/views/unit-view.js';

startProject({id: 'introducao', unit: introductionUnit, renderView: renderUnit});
