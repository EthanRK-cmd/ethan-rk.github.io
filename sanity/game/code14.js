gdjs.WinCH3Code = {};
gdjs.WinCH3Code.localVariables = [];
gdjs.WinCH3Code.idToCallbackMap = new Map();
gdjs.WinCH3Code.GDNewTextObjects1= [];
gdjs.WinCH3Code.GDNewTextObjects2= [];
gdjs.WinCH3Code.GDyouWin_9595bannerObjects1= [];
gdjs.WinCH3Code.GDyouWin_9595bannerObjects2= [];
gdjs.WinCH3Code.GDfloor_9595backroundObjects1= [];
gdjs.WinCH3Code.GDfloor_9595backroundObjects2= [];
gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects1= [];
gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects2= [];
gdjs.WinCH3Code.GDLightning_9595boltObjects1= [];
gdjs.WinCH3Code.GDLightning_9595boltObjects2= [];
gdjs.WinCH3Code.GDFinalTime2Objects1= [];
gdjs.WinCH3Code.GDFinalTime2Objects2= [];


gdjs.WinCH3Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("back_to_main_menu"), gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects1.length;i<l;++i) {
    if ( gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects1[k] = gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects1[i];
        ++k;
    }
}
gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getScene().getVariables().getFromIndex(0).sub(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("FinalTime2"), gdjs.WinCH3Code.GDFinalTime2Objects1);
{for(var i = 0, len = gdjs.WinCH3Code.GDFinalTime2Objects1.length ;i < len;++i) {
    gdjs.WinCH3Code.GDFinalTime2Objects1[i].getBehavior("Text").setText("Time: " + gdjs.evtTools.common.toString(Math.round(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber())) + "s");
}
}
}

}


};

gdjs.WinCH3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.WinCH3Code.GDNewTextObjects1.length = 0;
gdjs.WinCH3Code.GDNewTextObjects2.length = 0;
gdjs.WinCH3Code.GDyouWin_9595bannerObjects1.length = 0;
gdjs.WinCH3Code.GDyouWin_9595bannerObjects2.length = 0;
gdjs.WinCH3Code.GDfloor_9595backroundObjects1.length = 0;
gdjs.WinCH3Code.GDfloor_9595backroundObjects2.length = 0;
gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects1.length = 0;
gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects2.length = 0;
gdjs.WinCH3Code.GDLightning_9595boltObjects1.length = 0;
gdjs.WinCH3Code.GDLightning_9595boltObjects2.length = 0;
gdjs.WinCH3Code.GDFinalTime2Objects1.length = 0;
gdjs.WinCH3Code.GDFinalTime2Objects2.length = 0;

gdjs.WinCH3Code.eventsList0(runtimeScene);
gdjs.WinCH3Code.GDNewTextObjects1.length = 0;
gdjs.WinCH3Code.GDNewTextObjects2.length = 0;
gdjs.WinCH3Code.GDyouWin_9595bannerObjects1.length = 0;
gdjs.WinCH3Code.GDyouWin_9595bannerObjects2.length = 0;
gdjs.WinCH3Code.GDfloor_9595backroundObjects1.length = 0;
gdjs.WinCH3Code.GDfloor_9595backroundObjects2.length = 0;
gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects1.length = 0;
gdjs.WinCH3Code.GDback_9595to_9595main_9595menuObjects2.length = 0;
gdjs.WinCH3Code.GDLightning_9595boltObjects1.length = 0;
gdjs.WinCH3Code.GDLightning_9595boltObjects2.length = 0;
gdjs.WinCH3Code.GDFinalTime2Objects1.length = 0;
gdjs.WinCH3Code.GDFinalTime2Objects2.length = 0;


return;

}

gdjs['WinCH3Code'] = gdjs.WinCH3Code;
