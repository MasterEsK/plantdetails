sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'plantdetails',
            componentId: 'ZC_TAB_PLANT_LOGOList',
            contextPath: '/ZC_TAB_PLANT_LOGO'
        },
        CustomPageDefinitions
    );
});