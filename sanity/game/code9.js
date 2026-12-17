gdjs.WinCH1Code = {};
gdjs.WinCH1Code.localVariables = [];
gdjs.WinCH1Code.idToCallbackMap = new Map();
gdjs.WinCH1Code.GDLevel_95951_9595PlatformsObjects1= [];
gdjs.WinCH1Code.GDLevel_95951_9595PlatformsObjects2= [];
gdjs.WinCH1Code.GDLevel_95951_9595PlatformsObjects3= [];
gdjs.WinCH1Code.GDNewSpriteObjects1= [];
gdjs.WinCH1Code.GDNewSpriteObjects2= [];
gdjs.WinCH1Code.GDNewSpriteObjects3= [];
gdjs.WinCH1Code.GDLevel_95951_9595BackgroundObjects1= [];
gdjs.WinCH1Code.GDLevel_95951_9595BackgroundObjects2= [];
gdjs.WinCH1Code.GDLevel_95951_9595BackgroundObjects3= [];
gdjs.WinCH1Code.GDConjurer_95955Objects1= [];
gdjs.WinCH1Code.GDConjurer_95955Objects2= [];
gdjs.WinCH1Code.GDConjurer_95955Objects3= [];
gdjs.WinCH1Code.GDGoalObjects1= [];
gdjs.WinCH1Code.GDGoalObjects2= [];
gdjs.WinCH1Code.GDGoalObjects3= [];
gdjs.WinCH1Code.GDNewTiledSpriteObjects1= [];
gdjs.WinCH1Code.GDNewTiledSpriteObjects2= [];
gdjs.WinCH1Code.GDNewTiledSpriteObjects3= [];
gdjs.WinCH1Code.GDNewSprite2Objects1= [];
gdjs.WinCH1Code.GDNewSprite2Objects2= [];
gdjs.WinCH1Code.GDNewSprite2Objects3= [];
gdjs.WinCH1Code.GDGradeObjects1= [];
gdjs.WinCH1Code.GDGradeObjects2= [];
gdjs.WinCH1Code.GDGradeObjects3= [];
gdjs.WinCH1Code.GDAbysmalObjects1= [];
gdjs.WinCH1Code.GDAbysmalObjects2= [];
gdjs.WinCH1Code.GDAbysmalObjects3= [];
gdjs.WinCH1Code.GDInsufficientObjects1= [];
gdjs.WinCH1Code.GDInsufficientObjects2= [];
gdjs.WinCH1Code.GDInsufficientObjects3= [];
gdjs.WinCH1Code.GDTop_9595NotchObjects1= [];
gdjs.WinCH1Code.GDTop_9595NotchObjects2= [];
gdjs.WinCH1Code.GDTop_9595NotchObjects3= [];
gdjs.WinCH1Code.GDExemplaryObjects1= [];
gdjs.WinCH1Code.GDExemplaryObjects2= [];
gdjs.WinCH1Code.GDExemplaryObjects3= [];
gdjs.WinCH1Code.GDMinimumObjects1= [];
gdjs.WinCH1Code.GDMinimumObjects2= [];
gdjs.WinCH1Code.GDMinimumObjects3= [];
gdjs.WinCH1Code.GDMenuObjects1= [];
gdjs.WinCH1Code.GDMenuObjects2= [];
gdjs.WinCH1Code.GDMenuObjects3= [];


gdjs.WinCH1Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Menu"), gdjs.WinCH1Code.GDMenuObjects2);
{for(var i = 0, len = gdjs.WinCH1Code.GDMenuObjects2.length ;i < len;++i) {
    gdjs.WinCH1Code.GDMenuObjects2[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Menu"), gdjs.WinCH1Code.GDMenuObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.WinCH1Code.GDMenuObjects2.length;i<l;++i) {
    if ( gdjs.WinCH1Code.GDMenuObjects2[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.WinCH1Code.GDMenuObjects2[k] = gdjs.WinCH1Code.GDMenuObjects2[i];
        ++k;
    }
}
gdjs.WinCH1Code.GDMenuObjects2.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() == 7);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Minimum"), gdjs.WinCH1Code.GDMinimumObjects2);
{for(var i = 0, len = gdjs.WinCH1Code.GDMinimumObjects2.length ;i < len;++i) {
    gdjs.WinCH1Code.GDMinimumObjects2[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() > 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() < 10);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Exemplary"), gdjs.WinCH1Code.GDExemplaryObjects2);
{for(var i = 0, len = gdjs.WinCH1Code.GDExemplaryObjects2.length ;i < len;++i) {
    gdjs.WinCH1Code.GDExemplaryObjects2[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() < 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() > 1);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Insufficient"), gdjs.WinCH1Code.GDInsufficientObjects2);
{for(var i = 0, len = gdjs.WinCH1Code.GDInsufficientObjects2.length ;i < len;++i) {
    gdjs.WinCH1Code.GDInsufficientObjects2[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() <= 1);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Abysmal"), gdjs.WinCH1Code.GDAbysmalObjects2);
{for(var i = 0, len = gdjs.WinCH1Code.GDAbysmalObjects2.length ;i < len;++i) {
    gdjs.WinCH1Code.GDAbysmalObjects2[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() == 10);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Top_Notch"), gdjs.WinCH1Code.GDTop_9595NotchObjects1);
{for(var i = 0, len = gdjs.WinCH1Code.GDTop_9595NotchObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDTop_9595NotchObjects1[i].hide(false);
}
}
}

}


};gdjs.WinCH1Code.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.clampCamera(runtimeScene, -240, 0, 3700, 768, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(21587012);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Abysmal"), gdjs.WinCH1Code.GDAbysmalObjects1);
gdjs.copyArray(runtimeScene.getObjects("Exemplary"), gdjs.WinCH1Code.GDExemplaryObjects1);
gdjs.copyArray(runtimeScene.getObjects("Grade"), gdjs.WinCH1Code.GDGradeObjects1);
gdjs.copyArray(runtimeScene.getObjects("Insufficient"), gdjs.WinCH1Code.GDInsufficientObjects1);
gdjs.copyArray(runtimeScene.getObjects("Menu"), gdjs.WinCH1Code.GDMenuObjects1);
gdjs.copyArray(runtimeScene.getObjects("Minimum"), gdjs.WinCH1Code.GDMinimumObjects1);
gdjs.copyArray(runtimeScene.getObjects("Top_Notch"), gdjs.WinCH1Code.GDTop_9595NotchObjects1);
{for(var i = 0, len = gdjs.WinCH1Code.GDTop_9595NotchObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDTop_9595NotchObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.WinCH1Code.GDAbysmalObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDAbysmalObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.WinCH1Code.GDInsufficientObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDInsufficientObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.WinCH1Code.GDExemplaryObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDExemplaryObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.WinCH1Code.GDMinimumObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDMinimumObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "You Win");
}
{for(var i = 0, len = gdjs.WinCH1Code.GDGradeObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDGradeObjects1[i].hide();
}
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "Grader");
}
{for(var i = 0, len = gdjs.WinCH1Code.GDMenuObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDMenuObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "You Win") > 5;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Grade"), gdjs.WinCH1Code.GDGradeObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.WinCH1Code.GDNewSprite2Objects1);
{for(var i = 0, len = gdjs.WinCH1Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDNewSprite2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.WinCH1Code.GDGradeObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDGradeObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "Grader") > 10;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Grade"), gdjs.WinCH1Code.GDGradeObjects1);
{for(var i = 0, len = gdjs.WinCH1Code.GDGradeObjects1.length ;i < len;++i) {
    gdjs.WinCH1Code.GDGradeObjects1[i].hide();
}
}

{ //Subevents
gdjs.WinCH1Code.eventsList0(runtimeScene);} //End of subevents
}

}


};

gdjs.WinCH1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.WinCH1Code.GDLevel_95951_9595PlatformsObjects1.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595PlatformsObjects2.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595PlatformsObjects3.length = 0;
gdjs.WinCH1Code.GDNewSpriteObjects1.length = 0;
gdjs.WinCH1Code.GDNewSpriteObjects2.length = 0;
gdjs.WinCH1Code.GDNewSpriteObjects3.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595BackgroundObjects1.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595BackgroundObjects2.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595BackgroundObjects3.length = 0;
gdjs.WinCH1Code.GDConjurer_95955Objects1.length = 0;
gdjs.WinCH1Code.GDConjurer_95955Objects2.length = 0;
gdjs.WinCH1Code.GDConjurer_95955Objects3.length = 0;
gdjs.WinCH1Code.GDGoalObjects1.length = 0;
gdjs.WinCH1Code.GDGoalObjects2.length = 0;
gdjs.WinCH1Code.GDGoalObjects3.length = 0;
gdjs.WinCH1Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.WinCH1Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.WinCH1Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.WinCH1Code.GDNewSprite2Objects1.length = 0;
gdjs.WinCH1Code.GDNewSprite2Objects2.length = 0;
gdjs.WinCH1Code.GDNewSprite2Objects3.length = 0;
gdjs.WinCH1Code.GDGradeObjects1.length = 0;
gdjs.WinCH1Code.GDGradeObjects2.length = 0;
gdjs.WinCH1Code.GDGradeObjects3.length = 0;
gdjs.WinCH1Code.GDAbysmalObjects1.length = 0;
gdjs.WinCH1Code.GDAbysmalObjects2.length = 0;
gdjs.WinCH1Code.GDAbysmalObjects3.length = 0;
gdjs.WinCH1Code.GDInsufficientObjects1.length = 0;
gdjs.WinCH1Code.GDInsufficientObjects2.length = 0;
gdjs.WinCH1Code.GDInsufficientObjects3.length = 0;
gdjs.WinCH1Code.GDTop_9595NotchObjects1.length = 0;
gdjs.WinCH1Code.GDTop_9595NotchObjects2.length = 0;
gdjs.WinCH1Code.GDTop_9595NotchObjects3.length = 0;
gdjs.WinCH1Code.GDExemplaryObjects1.length = 0;
gdjs.WinCH1Code.GDExemplaryObjects2.length = 0;
gdjs.WinCH1Code.GDExemplaryObjects3.length = 0;
gdjs.WinCH1Code.GDMinimumObjects1.length = 0;
gdjs.WinCH1Code.GDMinimumObjects2.length = 0;
gdjs.WinCH1Code.GDMinimumObjects3.length = 0;
gdjs.WinCH1Code.GDMenuObjects1.length = 0;
gdjs.WinCH1Code.GDMenuObjects2.length = 0;
gdjs.WinCH1Code.GDMenuObjects3.length = 0;

gdjs.WinCH1Code.eventsList1(runtimeScene);
gdjs.WinCH1Code.GDLevel_95951_9595PlatformsObjects1.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595PlatformsObjects2.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595PlatformsObjects3.length = 0;
gdjs.WinCH1Code.GDNewSpriteObjects1.length = 0;
gdjs.WinCH1Code.GDNewSpriteObjects2.length = 0;
gdjs.WinCH1Code.GDNewSpriteObjects3.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595BackgroundObjects1.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595BackgroundObjects2.length = 0;
gdjs.WinCH1Code.GDLevel_95951_9595BackgroundObjects3.length = 0;
gdjs.WinCH1Code.GDConjurer_95955Objects1.length = 0;
gdjs.WinCH1Code.GDConjurer_95955Objects2.length = 0;
gdjs.WinCH1Code.GDConjurer_95955Objects3.length = 0;
gdjs.WinCH1Code.GDGoalObjects1.length = 0;
gdjs.WinCH1Code.GDGoalObjects2.length = 0;
gdjs.WinCH1Code.GDGoalObjects3.length = 0;
gdjs.WinCH1Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.WinCH1Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.WinCH1Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.WinCH1Code.GDNewSprite2Objects1.length = 0;
gdjs.WinCH1Code.GDNewSprite2Objects2.length = 0;
gdjs.WinCH1Code.GDNewSprite2Objects3.length = 0;
gdjs.WinCH1Code.GDGradeObjects1.length = 0;
gdjs.WinCH1Code.GDGradeObjects2.length = 0;
gdjs.WinCH1Code.GDGradeObjects3.length = 0;
gdjs.WinCH1Code.GDAbysmalObjects1.length = 0;
gdjs.WinCH1Code.GDAbysmalObjects2.length = 0;
gdjs.WinCH1Code.GDAbysmalObjects3.length = 0;
gdjs.WinCH1Code.GDInsufficientObjects1.length = 0;
gdjs.WinCH1Code.GDInsufficientObjects2.length = 0;
gdjs.WinCH1Code.GDInsufficientObjects3.length = 0;
gdjs.WinCH1Code.GDTop_9595NotchObjects1.length = 0;
gdjs.WinCH1Code.GDTop_9595NotchObjects2.length = 0;
gdjs.WinCH1Code.GDTop_9595NotchObjects3.length = 0;
gdjs.WinCH1Code.GDExemplaryObjects1.length = 0;
gdjs.WinCH1Code.GDExemplaryObjects2.length = 0;
gdjs.WinCH1Code.GDExemplaryObjects3.length = 0;
gdjs.WinCH1Code.GDMinimumObjects1.length = 0;
gdjs.WinCH1Code.GDMinimumObjects2.length = 0;
gdjs.WinCH1Code.GDMinimumObjects3.length = 0;
gdjs.WinCH1Code.GDMenuObjects1.length = 0;
gdjs.WinCH1Code.GDMenuObjects2.length = 0;
gdjs.WinCH1Code.GDMenuObjects3.length = 0;


return;

}

gdjs['WinCH1Code'] = gdjs.WinCH1Code;
