sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'plantdetails',
            componentId: 'ZC_TAB_PLANT_LOGOObjectPage',
            contextPath: '/ZC_TAB_PLANT_LOGO'
        },
        CustomPageDefinitions
    );
});