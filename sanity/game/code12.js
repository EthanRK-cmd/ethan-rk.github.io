gdjs.StartCH3Code = {};
gdjs.StartCH3Code.localVariables = [];
gdjs.StartCH3Code.idToCallbackMap = new Map();
gdjs.StartCH3Code.GDPlayObjects1= [];
gdjs.StartCH3Code.GDPlayObjects2= [];
gdjs.StartCH3Code.GDHow_9595to_9595playObjects1= [];
gdjs.StartCH3Code.GDHow_9595to_9595playObjects2= [];
gdjs.StartCH3Code.GDRedButtonWithMetalFrameObjects1= [];
gdjs.StartCH3Code.GDRedButtonWithMetalFrameObjects2= [];
gdjs.StartCH3Code.GDfloor_9595backroundObjects1= [];
gdjs.StartCH3Code.GDfloor_9595backroundObjects2= [];
gdjs.StartCH3Code.GDMain_9595menuObjects1= [];
gdjs.StartCH3Code.GDMain_9595menuObjects2= [];
gdjs.StartCH3Code.GDtitle_9595bannerObjects1= [];
gdjs.StartCH3Code.GDtitle_9595bannerObjects2= [];


gdjs.StartCH3Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Play"), gdjs.StartCH3Code.GDPlayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCH3Code.GDPlayObjects1.length;i<l;++i) {
    if ( gdjs.StartCH3Code.GDPlayObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.StartCH3Code.GDPlayObjects1[k] = gdjs.StartCH3Code.GDPlayObjects1[i];
        ++k;
    }
}
gdjs.StartCH3Code.GDPlayObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Chapter3", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("How_to_play"), gdjs.StartCH3Code.GDHow_9595to_9595playObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCH3Code.GDHow_9595to_9595playObjects1.length;i<l;++i) {
    if ( gdjs.StartCH3Code.GDHow_9595to_9595playObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.StartCH3Code.GDHow_9595to_9595playObjects1[k] = gdjs.StartCH3Code.GDHow_9595to_9595playObjects1[i];
        ++k;
    }
}
gdjs.StartCH3Code.GDHow_9595to_9595playObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "HowToPlayCH3", false);
}
}

}


};

gdjs.StartCH3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.StartCH3Code.GDPlayObjects1.length = 0;
gdjs.StartCH3Code.GDPlayObjects2.length = 0;
gdjs.StartCH3Code.GDHow_9595to_9595playObjects1.length = 0;
gdjs.StartCH3Code.GDHow_9595to_9595playObjects2.length = 0;
gdjs.StartCH3Code.GDRedButtonWithMetalFrameObjects1.length = 0;
gdjs.StartCH3Code.GDRedButtonWithMetalFrameObjects2.length = 0;
gdjs.StartCH3Code.GDfloor_9595backroundObjects1.length = 0;
gdjs.StartCH3Code.GDfloor_9595backroundObjects2.length = 0;
gdjs.StartCH3Code.GDMain_9595menuObjects1.length = 0;
gdjs.StartCH3Code.GDMain_9595menuObjects2.length = 0;
gdjs.StartCH3Code.GDtitle_9595bannerObjects1.length = 0;
gdjs.StartCH3Code.GDtitle_9595bannerObjects2.length = 0;

gdjs.StartCH3Code.eventsList0(runtimeScene);
gdjs.StartCH3Code.GDPlayObjects1.length = 0;
gdjs.StartCH3Code.GDPlayObjects2.length = 0;
gdjs.StartCH3Code.GDHow_9595to_9595playObjects1.length = 0;
gdjs.StartCH3Code.GDHow_9595to_9595playObjects2.length = 0;
gdjs.StartCH3Code.GDRedButtonWithMetalFrameObjects1.length = 0;
gdjs.StartCH3Code.GDRedButtonWithMetalFrameObjects2.length = 0;
gdjs.StartCH3Code.GDfloor_9595backroundObjects1.length = 0;
gdjs.StartCH3Code.GDfloor_9595backroundObjects2.length = 0;
gdjs.StartCH3Code.GDMain_9595menuObjects1.length = 0;
gdjs.StartCH3Code.GDMain_9595menuObjects2.length = 0;
gdjs.StartCH3Code.GDtitle_9595bannerObjects1.length = 0;
gdjs.StartCH3Code.GDtitle_9595bannerObjects2.length = 0;


return;

}

gdjs['StartCH3Code'] = gdjs.StartCH3Code;
