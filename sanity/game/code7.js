gdjs.StartCH1Code = {};
gdjs.StartCH1Code.localVariables = [];
gdjs.StartCH1Code.idToCallbackMap = new Map();
gdjs.StartCH1Code.GDNewSpriteObjects1= [];
gdjs.StartCH1Code.GDNewSpriteObjects2= [];
gdjs.StartCH1Code.GDNewSpriteObjects3= [];
gdjs.StartCH1Code.GDNewSprite2Objects1= [];
gdjs.StartCH1Code.GDNewSprite2Objects2= [];
gdjs.StartCH1Code.GDNewSprite2Objects3= [];
gdjs.StartCH1Code.GDNewSprite3Objects1= [];
gdjs.StartCH1Code.GDNewSprite3Objects2= [];
gdjs.StartCH1Code.GDNewSprite3Objects3= [];
gdjs.StartCH1Code.GDFlashObjects1= [];
gdjs.StartCH1Code.GDFlashObjects2= [];
gdjs.StartCH1Code.GDFlashObjects3= [];
gdjs.StartCH1Code.GDTutorialObjects1= [];
gdjs.StartCH1Code.GDTutorialObjects2= [];
gdjs.StartCH1Code.GDTutorialObjects3= [];
gdjs.StartCH1Code.GDNewSprite4Objects1= [];
gdjs.StartCH1Code.GDNewSprite4Objects2= [];
gdjs.StartCH1Code.GDNewSprite4Objects3= [];
gdjs.StartCH1Code.GDNewSprite5Objects1= [];
gdjs.StartCH1Code.GDNewSprite5Objects2= [];
gdjs.StartCH1Code.GDNewSprite5Objects3= [];


gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.StartCH1Code.GDNewSprite2Objects1});
gdjs.StartCH1Code.asyncCallback21428420 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.StartCH1Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Chapter1", false);
}
gdjs.StartCH1Code.localVariables.length = 0;
}
gdjs.StartCH1Code.idToCallbackMap.set(21428420, gdjs.StartCH1Code.asyncCallback21428420);
gdjs.StartCH1Code.eventsList0 = function(runtimeScene, asyncObjectsList) {

{


{
const parentAsyncObjectsList = asyncObjectsList;
{
const asyncObjectsList = gdjs.LongLivedObjectsList.from(parentAsyncObjectsList);
asyncObjectsList.backupLocalVariablesContainers(gdjs.StartCH1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(4), (runtimeScene) => (gdjs.StartCH1Code.asyncCallback21428420(runtimeScene, asyncObjectsList)), 21428420, asyncObjectsList);
}
}

}


};gdjs.StartCH1Code.asyncCallback21427236 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.StartCH1Code.localVariables);
gdjs.copyArray(runtimeScene.getObjects("Flash"), gdjs.StartCH1Code.GDFlashObjects2);
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.StartCH1Code.GDNewSprite3Objects2);
{for(var i = 0, len = gdjs.StartCH1Code.GDFlashObjects2.length ;i < len;++i) {
    gdjs.StartCH1Code.GDFlashObjects2[i].getBehavior("Opacity").setOpacity(200);
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDFlashObjects2.length ;i < len;++i) {
    gdjs.StartCH1Code.GDFlashObjects2[i].getBehavior("Tween").addObjectOpacityTween2("", 5, "easeInQuad", 3, false);
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite3Objects2.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite3Objects2[i].hide(false);
}
}

{ //Subevents
gdjs.StartCH1Code.eventsList0(runtimeScene, asyncObjectsList);} //End of subevents
gdjs.StartCH1Code.localVariables.length = 0;
}
gdjs.StartCH1Code.idToCallbackMap.set(21427236, gdjs.StartCH1Code.asyncCallback21427236);
gdjs.StartCH1Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.StartCH1Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1), (runtimeScene) => (gdjs.StartCH1Code.asyncCallback21427236(runtimeScene, asyncObjectsList)), 21427236, asyncObjectsList);
}
}

}


};gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.StartCH1Code.GDNewSprite2Objects1});
gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite2Objects1Objects = Hashtable.newFrom({"NewSprite2": gdjs.StartCH1Code.GDNewSprite2Objects1});
gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite4Objects1Objects = Hashtable.newFrom({"NewSprite4": gdjs.StartCH1Code.GDNewSprite4Objects1});
gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite5Objects1Objects = Hashtable.newFrom({"NewSprite5": gdjs.StartCH1Code.GDNewSprite5Objects1});
gdjs.StartCH1Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(21420780);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite3"), gdjs.StartCH1Code.GDNewSprite3Objects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.StartCH1Code.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("Tutorial"), gdjs.StartCH1Code.GDTutorialObjects1);
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite3Objects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite3Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDTutorialObjects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDTutorialObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite5Objects1[i].hide();
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.StartCH1Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite2Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(21426684);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.StartCH1Code.GDNewSpriteObjects1);
/* Reuse gdjs.StartCH1Code.GDNewSprite2Objects1 */
gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.StartCH1Code.GDNewSprite4Objects1);
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSpriteObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite4Objects1[i].hide();
}
}

{ //Subevents
gdjs.StartCH1Code.eventsList1(runtimeScene);} //End of subevents
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.StartCH1Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite2Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
/* Reuse gdjs.StartCH1Code.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationName("Hover");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.StartCH1Code.GDNewSprite2Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite2Objects1Objects, runtimeScene, true, true);
if (isConditionTrue_0) {
/* Reuse gdjs.StartCH1Code.GDNewSprite2Objects1 */
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite2Objects1[i].getBehavior("Animation").setAnimationName("NewSprite2");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite4"), gdjs.StartCH1Code.GDNewSprite4Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite4Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("NewSprite"), gdjs.StartCH1Code.GDNewSpriteObjects1);
gdjs.copyArray(runtimeScene.getObjects("NewSprite2"), gdjs.StartCH1Code.GDNewSprite2Objects1);
/* Reuse gdjs.StartCH1Code.GDNewSprite4Objects1 */
gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.StartCH1Code.GDNewSprite5Objects1);
gdjs.copyArray(runtimeScene.getObjects("Tutorial"), gdjs.StartCH1Code.GDTutorialObjects1);
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite2Objects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite2Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSpriteObjects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSpriteObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite4Objects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite4Objects1[i].hide();
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDTutorialObjects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDTutorialObjects1[i].hide(false);
}
}
{for(var i = 0, len = gdjs.StartCH1Code.GDNewSprite5Objects1.length ;i < len;++i) {
    gdjs.StartCH1Code.GDNewSprite5Objects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("NewSprite5"), gdjs.StartCH1Code.GDNewSprite5Objects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.StartCH1Code.mapOfGDgdjs_9546StartCH1Code_9546GDNewSprite5Objects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StartCH1", false);
}
}

}


};

gdjs.StartCH1Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.StartCH1Code.GDNewSpriteObjects1.length = 0;
gdjs.StartCH1Code.GDNewSpriteObjects2.length = 0;
gdjs.StartCH1Code.GDNewSpriteObjects3.length = 0;
gdjs.StartCH1Code.GDNewSprite2Objects1.length = 0;
gdjs.StartCH1Code.GDNewSprite2Objects2.length = 0;
gdjs.StartCH1Code.GDNewSprite2Objects3.length = 0;
gdjs.StartCH1Code.GDNewSprite3Objects1.length = 0;
gdjs.StartCH1Code.GDNewSprite3Objects2.length = 0;
gdjs.StartCH1Code.GDNewSprite3Objects3.length = 0;
gdjs.StartCH1Code.GDFlashObjects1.length = 0;
gdjs.StartCH1Code.GDFlashObjects2.length = 0;
gdjs.StartCH1Code.GDFlashObjects3.length = 0;
gdjs.StartCH1Code.GDTutorialObjects1.length = 0;
gdjs.StartCH1Code.GDTutorialObjects2.length = 0;
gdjs.StartCH1Code.GDTutorialObjects3.length = 0;
gdjs.StartCH1Code.GDNewSprite4Objects1.length = 0;
gdjs.StartCH1Code.GDNewSprite4Objects2.length = 0;
gdjs.StartCH1Code.GDNewSprite4Objects3.length = 0;
gdjs.StartCH1Code.GDNewSprite5Objects1.length = 0;
gdjs.StartCH1Code.GDNewSprite5Objects2.length = 0;
gdjs.StartCH1Code.GDNewSprite5Objects3.length = 0;

gdjs.StartCH1Code.eventsList2(runtimeScene);
gdjs.StartCH1Code.GDNewSpriteObjects1.length = 0;
gdjs.StartCH1Code.GDNewSpriteObjects2.length = 0;
gdjs.StartCH1Code.GDNewSpriteObjects3.length = 0;
gdjs.StartCH1Code.GDNewSprite2Objects1.length = 0;
gdjs.StartCH1Code.GDNewSprite2Objects2.length = 0;
gdjs.StartCH1Code.GDNewSprite2Objects3.length = 0;
gdjs.StartCH1Code.GDNewSprite3Objects1.length = 0;
gdjs.StartCH1Code.GDNewSprite3Objects2.length = 0;
gdjs.StartCH1Code.GDNewSprite3Objects3.length = 0;
gdjs.StartCH1Code.GDFlashObjects1.length = 0;
gdjs.StartCH1Code.GDFlashObjects2.length = 0;
gdjs.StartCH1Code.GDFlashObjects3.length = 0;
gdjs.StartCH1Code.GDTutorialObjects1.length = 0;
gdjs.StartCH1Code.GDTutorialObjects2.length = 0;
gdjs.StartCH1Code.GDTutorialObjects3.length = 0;
gdjs.StartCH1Code.GDNewSprite4Objects1.length = 0;
gdjs.StartCH1Code.GDNewSprite4Objects2.length = 0;
gdjs.StartCH1Code.GDNewSprite4Objects3.length = 0;
gdjs.StartCH1Code.GDNewSprite5Objects1.length = 0;
gdjs.StartCH1Code.GDNewSprite5Objects2.length = 0;
gdjs.StartCH1Code.GDNewSprite5Objects3.length = 0;


return;

}

gdjs['StartCH1Code'] = gdjs.StartCH1Code;
