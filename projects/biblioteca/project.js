import {startProject} from '../../assets/js/app.js';
import {renderLibrary, bindLibrary} from '../../assets/js/views/library-view.js';

startProject({id: 'biblioteca', renderView: renderLibrary, bindView: bindLibrary});
