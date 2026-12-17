gdjs.MainMenuCode = {};
gdjs.MainMenuCode.localVariables = [];
gdjs.MainMenuCode.idToCallbackMap = new Map();
gdjs.MainMenuCode.GDTitleObjects1= [];
gdjs.MainMenuCode.GDTitleObjects2= [];
gdjs.MainMenuCode.GDTitleObjects3= [];
gdjs.MainMenuCode.GDPlayButtonObjects1= [];
gdjs.MainMenuCode.GDPlayButtonObjects2= [];
gdjs.MainMenuCode.GDPlayButtonObjects3= [];
gdjs.MainMenuCode.GDChapter1Objects1= [];
gdjs.MainMenuCode.GDChapter1Objects2= [];
gdjs.MainMenuCode.GDChapter1Objects3= [];
gdjs.MainMenuCode.GDChapter_95952Objects1= [];
gdjs.MainMenuCode.GDChapter_95952Objects2= [];
gdjs.MainMenuCode.GDChapter_95952Objects3= [];
gdjs.MainMenuCode.GDChapter_95953Objects1= [];
gdjs.MainMenuCode.GDChapter_95953Objects2= [];
gdjs.MainMenuCode.GDChapter_95953Objects3= [];
gdjs.MainMenuCode.GDC2HowToTextObjects1= [];
gdjs.MainMenuCode.GDC2HowToTextObjects2= [];
gdjs.MainMenuCode.GDC2HowToTextObjects3= [];
gdjs.MainMenuCode.GDC1HowToTextObjects1= [];
gdjs.MainMenuCode.GDC1HowToTextObjects2= [];
gdjs.MainMenuCode.GDC1HowToTextObjects3= [];
gdjs.MainMenuCode.GDC3HowToTextObjects1= [];
gdjs.MainMenuCode.GDC3HowToTextObjects2= [];
gdjs.MainMenuCode.GDC3HowToTextObjects3= [];


gdjs.MainMenuCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Chapter1"), gdjs.MainMenuCode.GDChapter1Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDChapter1Objects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDChapter1Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDChapter1Objects2[k] = gdjs.MainMenuCode.GDChapter1Objects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDChapter1Objects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StartCH1", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chapter_2"), gdjs.MainMenuCode.GDChapter_95952Objects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDChapter_95952Objects2.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDChapter_95952Objects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDChapter_95952Objects2[k] = gdjs.MainMenuCode.GDChapter_95952Objects2[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDChapter_95952Objects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StartCh2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chapter_3"), gdjs.MainMenuCode.GDChapter_95953Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDChapter_95953Objects1.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDChapter_95953Objects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDChapter_95953Objects1[k] = gdjs.MainMenuCode.GDChapter_95953Objects1[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDChapter_95953Objects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StartCH3", false);
}
}

}


};gdjs.MainMenuCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("C1HowToText"), gdjs.MainMenuCode.GDC1HowToTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("C2HowToText"), gdjs.MainMenuCode.GDC2HowToTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("C3HowToText"), gdjs.MainMenuCode.GDC3HowToTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Chapter1"), gdjs.MainMenuCode.GDChapter1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Chapter_2"), gdjs.MainMenuCode.GDChapter_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("Chapter_3"), gdjs.MainMenuCode.GDChapter_95953Objects1);
{for(var i = 0, len = gdjs.MainMenuCode.GDChapter1Objects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDChapter1Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDChapter_95952Objects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDChapter_95952Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDChapter_95953Objects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDChapter_95953Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDC1HowToTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDC1HowToTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDC2HowToTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDC2HowToTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDC3HowToTextObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDC3HowToTextObjects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("PlayButton"), gdjs.MainMenuCode.GDPlayButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.MainMenuCode.GDPlayButtonObjects1.length;i<l;++i) {
    if ( gdjs.MainMenuCode.GDPlayButtonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.MainMenuCode.GDPlayButtonObjects1[k] = gdjs.MainMenuCode.GDPlayButtonObjects1[i];
        ++k;
    }
}
gdjs.MainMenuCode.GDPlayButtonObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Chapter1"), gdjs.MainMenuCode.GDChapter1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Chapter_2"), gdjs.MainMenuCode.GDChapter_95952Objects1);
gdjs.copyArray(runtimeScene.getObjects("Chapter_3"), gdjs.MainMenuCode.GDChapter_95953Objects1);
/* Reuse gdjs.MainMenuCode.GDPlayButtonObjects1 */
gdjs.copyArray(runtimeScene.getObjects("Title"), gdjs.MainMenuCode.GDTitleObjects1);
{for(var i = 0, len = gdjs.MainMenuCode.GDPlayButtonObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDPlayButtonObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDTitleObjects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDTitleObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDChapter1Objects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDChapter1Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDChapter_95952Objects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDChapter_95952Objects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.MainMenuCode.GDChapter_95953Objects1.length ;i < len;++i) {
    gdjs.MainMenuCode.GDChapter_95953Objects1[i].hide(false);
}
}
}

}


{


gdjs.MainMenuCode.eventsList0(runtimeScene);
}


};

gdjs.MainMenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MainMenuCode.GDTitleObjects1.length = 0;
gdjs.MainMenuCode.GDTitleObjects2.length = 0;
gdjs.MainMenuCode.GDTitleObjects3.length = 0;
gdjs.MainMenuCode.GDPlayButtonObjects1.length = 0;
gdjs.MainMenuCode.GDPlayButtonObjects2.length = 0;
gdjs.MainMenuCode.GDPlayButtonObjects3.length = 0;
gdjs.MainMenuCode.GDChapter1Objects1.length = 0;
gdjs.MainMenuCode.GDChapter1Objects2.length = 0;
gdjs.MainMenuCode.GDChapter1Objects3.length = 0;
gdjs.MainMenuCode.GDChapter_95952Objects1.length = 0;
gdjs.MainMenuCode.GDChapter_95952Objects2.length = 0;
gdjs.MainMenuCode.GDChapter_95952Objects3.length = 0;
gdjs.MainMenuCode.GDChapter_95953Objects1.length = 0;
gdjs.MainMenuCode.GDChapter_95953Objects2.length = 0;
gdjs.MainMenuCode.GDChapter_95953Objects3.length = 0;
gdjs.MainMenuCode.GDC2HowToTextObjects1.length = 0;
gdjs.MainMenuCode.GDC2HowToTextObjects2.length = 0;
gdjs.MainMenuCode.GDC2HowToTextObjects3.length = 0;
gdjs.MainMenuCode.GDC1HowToTextObjects1.length = 0;
gdjs.MainMenuCode.GDC1HowToTextObjects2.length = 0;
gdjs.MainMenuCode.GDC1HowToTextObjects3.length = 0;
gdjs.MainMenuCode.GDC3HowToTextObjects1.length = 0;
gdjs.MainMenuCode.GDC3HowToTextObjects2.length = 0;
gdjs.MainMenuCode.GDC3HowToTextObjects3.length = 0;

gdjs.MainMenuCode.eventsList1(runtimeScene);
gdjs.MainMenuCode.GDTitleObjects1.length = 0;
gdjs.MainMenuCode.GDTitleObjects2.length = 0;
gdjs.MainMenuCode.GDTitleObjects3.length = 0;
gdjs.MainMenuCode.GDPlayButtonObjects1.length = 0;
gdjs.MainMenuCode.GDPlayButtonObjects2.length = 0;
gdjs.MainMenuCode.GDPlayButtonObjects3.length = 0;
gdjs.MainMenuCode.GDChapter1Objects1.length = 0;
gdjs.MainMenuCode.GDChapter1Objects2.length = 0;
gdjs.MainMenuCode.GDChapter1Objects3.length = 0;
gdjs.MainMenuCode.GDChapter_95952Objects1.length = 0;
gdjs.MainMenuCode.GDChapter_95952Objects2.length = 0;
gdjs.MainMenuCode.GDChapter_95952Objects3.length = 0;
gdjs.MainMenuCode.GDChapter_95953Objects1.length = 0;
gdjs.MainMenuCode.GDChapter_95953Objects2.length = 0;
gdjs.MainMenuCode.GDChapter_95953Objects3.length = 0;
gdjs.MainMenuCode.GDC2HowToTextObjects1.length = 0;
gdjs.MainMenuCode.GDC2HowToTextObjects2.length = 0;
gdjs.MainMenuCode.GDC2HowToTextObjects3.length = 0;
gdjs.MainMenuCode.GDC1HowToTextObjects1.length = 0;
gdjs.MainMenuCode.GDC1HowToTextObjects2.length = 0;
gdjs.MainMenuCode.GDC1HowToTextObjects3.length = 0;
gdjs.MainMenuCode.GDC3HowToTextObjects1.length = 0;
gdjs.MainMenuCode.GDC3HowToTextObjects2.length = 0;
gdjs.MainMenuCode.GDC3HowToTextObjects3.length = 0;


return;

}

gdjs['MainMenuCode'] = gdjs.MainMenuCode;
