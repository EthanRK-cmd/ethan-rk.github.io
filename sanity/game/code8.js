gdjs.DeathCH1Code = {};
gdjs.DeathCH1Code.localVariables = [];
gdjs.DeathCH1Code.idToCallbackMap = new Map();
gdjs.DeathCH1Code.GDLevel_95951_9595PlatformsObjects1= [];
gdjs.DeathCH1Code.GDLevel_95951_9595PlatformsObjects2= [];
gdjs.DeathCH1Code.GDLevel_95951_9595PlatformsObjects3= [];
gdjs.DeathCH1Code.GDNewSpriteObjects1= [];
gdjs.DeathCH1Code.GDNewSpriteObjects2= [];
gdjs.DeathCH1Code.GDNewSpriteObjects3= [];
gdjs.DeathCH1Code.GDLevel_95951_9595BackgroundObjects1= [];
gdjs.DeathCH1Code.GDLevel_95951_9595BackgroundObjects2= [];
gdjs.DeathCH1Code.GDLevel_95951_9595BackgroundObjects3= [];
gdjs.DeathCH1Code.GDConjurer_95955Objects1= [];
gdjs.DeathCH1Code.GDConjurer_95955Objects2= [];
gdjs.DeathCH1Code.GDConjurer_95955Objects3= [];
gdjs.DeathCH1Code.GDGoalObjects1= [];
gdjs.DeathCH1Code.GDGoalObjects2= [];
gdjs.DeathCH1Code.GDGoalObjects3= [];
gdjs.DeathCH1Code.GDNewTiledSpriteObjects1= [];
gdjs.DeathCH1Code.GDNewTiledSpriteObjects2= [];
gdjs.DeathCH1Code.GDNewTiledSpriteObjects3= [];
gdjs.DeathCH1Code.GDNewSprite2Objects1= [];
gdjs.DeathCH1Code.GDNewSprite2Objects2= [];
gdjs.DeathCH1Code.GDNewSprite2Objects3= [];
gdjs.DeathCH1Code.GDNewSprite3Objects1= [];
gdjs.DeathCH1Code.GDNewSprite3Objects2= [];
gdjs.DeathCH1Code.GDNewSprite3Objects3= [];
gdjs.DeathCH1Code.GDNewSprite4Objects1= [];
gdjs.DeathCH1Code.GDNewSprite4Objects2= [];
gdjs.DeathCH1Code.GDNewSprite4Objects3= [];


gdjs.DeathCH1Code.asyncCallback21506556 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.DeathCH1Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.DeathCH1Code.GDNewSprite4Objects3);
{for(var i = 0, len = gdjs.DeathCH1Code.GDNewSprite4Objects3.length ;i < len;++i) {
    gdjs.DeathCH1Code.GDNewSprite4Objects3[i].hide(false);
}
}
gdjs.DeathCH1Code.localVariables.length = 0;
}
gdjs.DeathCH1Code.idToCallbackMap.set(21506556, gdjs.DeathCH1Code.asyncCallback21506556);
gdjs.DeathCH1Code.eventsList0 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.DeathCH1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(2), (runtimeScene) => (gdjs.DeathCH1Code.asyncCallback21506556(runtimeScene, asyncObjectsList)), 21506556, asyncObjectsList);
}
}

}


};gdjs.DeathCH1Code.asyncCallback21506972 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.DeathCH1Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.DeathCH1Code.GDNewSprite3Objects2);
{for(var i = 0, len = gdjs.DeathCH1Code.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.DeathCH1Code.GDNewSprite3Objects2[i].hide(false);
}
}

{ //Subevents
gdjs.DeathCH1Code.eventsList0(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.DeathCH1Code.localVariables.length = 0;
}
gdjs.DeathCH1Code.idToCallbackMap.set(21506972, gdjs.DeathCH1Code.asyncCallback21506972);
gdjs.DeathCH1Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.DeathCH1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.DeathCH1Code.asyncCallback21506972(runtimeScene, asyncObjectsList)), 21506972, asyncObjectsList);
}
}

}


};gdjs.DeathCH1Code.mapOfGDgdjs_9546DeathCH1Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs.DeathCH1Code.GDNewSprite4Objects1});
gdjs.DeathCH1Code.eventsList2 = function(runtimeScene) {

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
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.DeathCH1Code.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.DeathCH1Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs.DeathCH1Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.DeathCH1Code.GDNewSprite3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.DeathCH1Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.DeathCH1Code.GDNewSprite4Objects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
{

{ //Subevents
gdjs.DeathCH1Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.DeathCH1Code.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.DeathCH1Code.mapOfGDgdjs_9546DeathCH1Code_9546GDNewSprite4Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
}
}

}


};

gdjs.DeathCH1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.DeathCH1Code.GDLevel_95951_9595PlatformsObjects1.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595PlatformsObjects2.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595PlatformsObjects3.length = 0;
gdjs.DeathCH1Code.GDNewSpriteObjects1.length = 0;
gdjs.DeathCH1Code.GDNewSpriteObjects2.length = 0;
gdjs.DeathCH1Code.GDNewSpriteObjects3.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595BackgroundObjects1.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595BackgroundObjects2.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595BackgroundObjects3.length = 0;
gdjs.DeathCH1Code.GDConjurer_95955Objects1.length = 0;
gdjs.DeathCH1Code.GDConjurer_95955Objects2.length = 0;
gdjs.DeathCH1Code.GDConjurer_95955Objects3.length = 0;
gdjs.DeathCH1Code.GDGoalObjects1.length = 0;
gdjs.DeathCH1Code.GDGoalObjects2.length = 0;
gdjs.DeathCH1Code.GDGoalObjects3.length = 0;
gdjs.DeathCH1Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.DeathCH1Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.DeathCH1Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.DeathCH1Code.GDNewSprite2Objects1.length = 0;
gdjs.DeathCH1Code.GDNewSprite2Objects2.length = 0;
gdjs.DeathCH1Code.GDNewSprite2Objects3.length = 0;
gdjs.DeathCH1Code.GDNewSprite3Objects1.length = 0;
gdjs.DeathCH1Code.GDNewSprite3Objects2.length = 0;
gdjs.DeathCH1Code.GDNewSprite3Objects3.length = 0;
gdjs.DeathCH1Code.GDNewSprite4Objects1.length = 0;
gdjs.DeathCH1Code.GDNewSprite4Objects2.length = 0;
gdjs.DeathCH1Code.GDNewSprite4Objects3.length = 0;

gdjs.DeathCH1Code.eventsList2(runtimeScene);
gdjs.DeathCH1Code.GDLevel_95951_9595PlatformsObjects1.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595PlatformsObjects2.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595PlatformsObjects3.length = 0;
gdjs.DeathCH1Code.GDNewSpriteObjects1.length = 0;
gdjs.DeathCH1Code.GDNewSpriteObjects2.length = 0;
gdjs.DeathCH1Code.GDNewSpriteObjects3.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595BackgroundObjects1.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595BackgroundObjects2.length = 0;
gdjs.DeathCH1Code.GDLevel_95951_9595BackgroundObjects3.length = 0;
gdjs.DeathCH1Code.GDConjurer_95955Objects1.length = 0;
gdjs.DeathCH1Code.GDConjurer_95955Objects2.length = 0;
gdjs.DeathCH1Code.GDConjurer_95955Objects3.length = 0;
gdjs.DeathCH1Code.GDGoalObjects1.length = 0;
gdjs.DeathCH1Code.GDGoalObjects2.length = 0;
gdjs.DeathCH1Code.GDGoalObjects3.length = 0;
gdjs.DeathCH1Code.GDNewTiledSpriteObjects1.length = 0;
gdjs.DeathCH1Code.GDNewTiledSpriteObjects2.length = 0;
gdjs.DeathCH1Code.GDNewTiledSpriteObjects3.length = 0;
gdjs.DeathCH1Code.GDNewSprite2Objects1.length = 0;
gdjs.DeathCH1Code.GDNewSprite2Objects2.length = 0;
gdjs.DeathCH1Code.GDNewSprite2Objects3.length = 0;
gdjs.DeathCH1Code.GDNewSprite3Objects1.length = 0;
gdjs.DeathCH1Code.GDNewSprite3Objects2.length = 0;
gdjs.DeathCH1Code.GDNewSprite3Objects3.length = 0;
gdjs.DeathCH1Code.GDNewSprite4Objects1.length = 0;
gdjs.DeathCH1Code.GDNewSprite4Objects2.length = 0;
gdjs.DeathCH1Code.GDNewSprite4Objects3.length = 0;


return;

}

gdjs['DeathCH1Code'] = gdjs.DeathCH1Code;
