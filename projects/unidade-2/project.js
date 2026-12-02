import {startProject} from '../../assets/js/app.js';
import {unitTwo} from './content.js';
import {renderUnit} from '../../assets/js/views/unit-view.js';
import {bindUnitTwoTools, takeReadingDestination} from './tools.js';

startProject({id: 'unidade-2', unit: unitTwo, renderView: renderUnit, bindTools: bindUnitTwoTools, takeDestination: takeReadingDestination});
