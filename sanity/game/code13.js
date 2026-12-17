gdjs.GameOverCH3Code = {};
gdjs.GameOverCH3Code.localVariables = [];
gdjs.GameOverCH3Code.idToCallbackMap = new Map();
gdjs.GameOverCH3Code.GDtitle_9595bannerObjects1= [];
gdjs.GameOverCH3Code.GDtitle_9595bannerObjects2= [];
gdjs.GameOverCH3Code.GDGame_9595overObjects1= [];
gdjs.GameOverCH3Code.GDGame_9595overObjects2= [];
gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects1= [];
gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects2= [];
gdjs.GameOverCH3Code.GDgame_9595overObjects1= [];
gdjs.GameOverCH3Code.GDgame_9595overObjects2= [];
gdjs.GameOverCH3Code.GDrestart_95952Objects1= [];
gdjs.GameOverCH3Code.GDrestart_95952Objects2= [];


gdjs.GameOverCH3Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Back_to_main_menu"), gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects1.length;i<l;++i) {
    if ( gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects1[k] = gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects1[i];
        ++k;
    }
}
gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("restart_2"), gdjs.GameOverCH3Code.GDrestart_95952Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.GameOverCH3Code.GDrestart_95952Objects1.length;i<l;++i) {
    if ( gdjs.GameOverCH3Code.GDrestart_95952Objects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.GameOverCH3Code.GDrestart_95952Objects1[k] = gdjs.GameOverCH3Code.GDrestart_95952Objects1[i];
        ++k;
    }
}
gdjs.GameOverCH3Code.GDrestart_95952Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Chapter3", false);
}
}

}


};

gdjs.GameOverCH3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.GameOverCH3Code.GDtitle_9595bannerObjects1.length = 0;
gdjs.GameOverCH3Code.GDtitle_9595bannerObjects2.length = 0;
gdjs.GameOverCH3Code.GDGame_9595overObjects1.length = 0;
gdjs.GameOverCH3Code.GDGame_9595overObjects2.length = 0;
gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects1.length = 0;
gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects2.length = 0;
gdjs.GameOverCH3Code.GDgame_9595overObjects1.length = 0;
gdjs.GameOverCH3Code.GDgame_9595overObjects2.length = 0;
gdjs.GameOverCH3Code.GDrestart_95952Objects1.length = 0;
gdjs.GameOverCH3Code.GDrestart_95952Objects2.length = 0;

gdjs.GameOverCH3Code.eventsList0(runtimeScene);
gdjs.GameOverCH3Code.GDtitle_9595bannerObjects1.length = 0;
gdjs.GameOverCH3Code.GDtitle_9595bannerObjects2.length = 0;
gdjs.GameOverCH3Code.GDGame_9595overObjects1.length = 0;
gdjs.GameOverCH3Code.GDGame_9595overObjects2.length = 0;
gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects1.length = 0;
gdjs.GameOverCH3Code.GDBack_9595to_9595main_9595menuObjects2.length = 0;
gdjs.GameOverCH3Code.GDgame_9595overObjects1.length = 0;
gdjs.GameOverCH3Code.GDgame_9595overObjects2.length = 0;
gdjs.GameOverCH3Code.GDrestart_95952Objects1.length = 0;
gdjs.GameOverCH3Code.GDrestart_95952Objects2.length = 0;


return;

}

gdjs['GameOverCH3Code'] = gdjs.GameOverCH3Code;
