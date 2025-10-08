sap.ui.require(
    [
        'sap/fe/test/JourneyRunner',
        'plantdetails/test/integration/FirstJourney',
		'plantdetails/test/integration/pages/ZC_TAB_PLANT_LOGOList',
		'plantdetails/test/integration/pages/ZC_TAB_PLANT_LOGOObjectPage'
    ],
    function(JourneyRunner, opaJourney, ZC_TAB_PLANT_LOGOList, ZC_TAB_PLANT_LOGOObjectPage) {
        'use strict';
        var JourneyRunner = new JourneyRunner({
            // start index.html in web folder
            launchUrl: sap.ui.require.toUrl('plantdetails') + '/index.html'
        });

       
        JourneyRunner.run(
            {
                pages: { 
					onTheZC_TAB_PLANT_LOGOList: ZC_TAB_PLANT_LOGOList,
					onTheZC_TAB_PLANT_LOGOObjectPage: ZC_TAB_PLANT_LOGOObjectPage
                }
            },
            opaJourney.run
        );
    }
);