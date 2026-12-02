import {startProject} from '../../assets/js/app.js';
import {unitThree} from './content.js';
import {renderUnit} from '../../assets/js/views/unit-view.js';
import {bindUnitThreeTools} from './tools.js';

startProject({id: 'unidade-3', unit: unitThree, renderView: renderUnit, bindTools: bindUnitThreeTools});
