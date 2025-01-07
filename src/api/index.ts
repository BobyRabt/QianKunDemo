import analyse from './analyse';
import common from './common';
import enterprise from './enterprise';
import enterpriseAuth from './enterpriseAuth';
import goods from './goods';
import system from './system';

export default {
    ...common,
    ...enterprise,
    ...goods,
    ...enterpriseAuth,
    ...system,
    ...analyse,
};
