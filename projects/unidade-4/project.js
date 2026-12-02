import {startProject} from '../../assets/js/app.js';
import {unitFour} from './content.js';
import {renderUnit} from '../../assets/js/views/unit-view.js';
import {bindUnitFourTools} from './tools.js';

startProject({id: 'unidade-4', unit: unitFour, renderView: renderUnit, bindTools: bindUnitFourTools});
