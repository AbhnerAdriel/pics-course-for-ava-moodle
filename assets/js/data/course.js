import {introductionUnit} from '../../../projects/introducao/content.js';
import {welcomeUnit} from '../../../projects/boas-vindas/content.js';
import {unitOne} from '../../../projects/unidade-1/content.js';
import {unitTwo} from '../../../projects/unidade-2/content.js';
import {unitThree} from '../../../projects/unidade-3/content.js';
import {unitFour} from '../../../projects/unidade-4/content.js';
import {conclusionUnit} from '../../../projects/conclusao/content.js';

export {course} from './catalog.js';

export const unitsBySlug = new Map([
    [introductionUnit.slug, introductionUnit],
    [welcomeUnit.slug, welcomeUnit],
    [unitOne.slug, unitOne],
    [unitTwo.slug, unitTwo],
    [unitThree.slug, unitThree],
    [unitFour.slug, unitFour],
    [conclusionUnit.slug, conclusionUnit],
]);
