gdjs.Chapter2Code = {};
gdjs.Chapter2Code.localVariables = [];
gdjs.Chapter2Code.idToCallbackMap = new Map();
gdjs.Chapter2Code.GDWooden_9595FloorObjects1= [];
gdjs.Chapter2Code.GDWooden_9595FloorObjects2= [];
gdjs.Chapter2Code.GDStone_9595WallObjects1= [];
gdjs.Chapter2Code.GDStone_9595WallObjects2= [];
gdjs.Chapter2Code.GDPlayerObjects1= [];
gdjs.Chapter2Code.GDPlayerObjects2= [];
gdjs.Chapter2Code.GDBarrierObjects1= [];
gdjs.Chapter2Code.GDBarrierObjects2= [];
gdjs.Chapter2Code.GDTorchObjects1= [];
gdjs.Chapter2Code.GDTorchObjects2= [];
gdjs.Chapter2Code.GDLockedDoorObjects1= [];
gdjs.Chapter2Code.GDLockedDoorObjects2= [];
gdjs.Chapter2Code.GDChestObjects1= [];
gdjs.Chapter2Code.GDChestObjects2= [];
gdjs.Chapter2Code.GDChestInteractObjects1= [];
gdjs.Chapter2Code.GDChestInteractObjects2= [];
gdjs.Chapter2Code.GDChest2Objects1= [];
gdjs.Chapter2Code.GDChest2Objects2= [];
gdjs.Chapter2Code.GDChest2InteractObjects1= [];
gdjs.Chapter2Code.GDChest2InteractObjects2= [];
gdjs.Chapter2Code.GDChest1TextObjects1= [];
gdjs.Chapter2Code.GDChest1TextObjects2= [];
gdjs.Chapter2Code.GDChest2TextObjects1= [];
gdjs.Chapter2Code.GDChest2TextObjects2= [];
gdjs.Chapter2Code.GDChest3TextObjects1= [];
gdjs.Chapter2Code.GDChest3TextObjects2= [];
gdjs.Chapter2Code.GDChest4TextObjects1= [];
gdjs.Chapter2Code.GDChest4TextObjects2= [];
gdjs.Chapter2Code.GDChest3InteractObjects1= [];
gdjs.Chapter2Code.GDChest3InteractObjects2= [];
gdjs.Chapter2Code.GDChest4InteractObjects1= [];
gdjs.Chapter2Code.GDChest4InteractObjects2= [];
gdjs.Chapter2Code.GDChest3Objects1= [];
gdjs.Chapter2Code.GDChest3Objects2= [];
gdjs.Chapter2Code.GDChest4Objects1= [];
gdjs.Chapter2Code.GDChest4Objects2= [];
gdjs.Chapter2Code.GDChest5Objects1= [];
gdjs.Chapter2Code.GDChest5Objects2= [];
gdjs.Chapter2Code.GDChest5InteractObjects1= [];
gdjs.Chapter2Code.GDChest5InteractObjects2= [];
gdjs.Chapter2Code.GDChest5TextObjects1= [];
gdjs.Chapter2Code.GDChest5TextObjects2= [];
gdjs.Chapter2Code.GDDoorInteractObjects1= [];
gdjs.Chapter2Code.GDDoorInteractObjects2= [];
gdjs.Chapter2Code.GDDoorTextObjects1= [];
gdjs.Chapter2Code.GDDoorTextObjects2= [];
gdjs.Chapter2Code.GDStatueObjects1= [];
gdjs.Chapter2Code.GDStatueObjects2= [];
gdjs.Chapter2Code.GDScissor_9595TableObjects1= [];
gdjs.Chapter2Code.GDScissor_9595TableObjects2= [];
gdjs.Chapter2Code.GDScissorCollisionObjects1= [];
gdjs.Chapter2Code.GDScissorCollisionObjects2= [];
gdjs.Chapter2Code.GDBushObjects1= [];
gdjs.Chapter2Code.GDBushObjects2= [];
gdjs.Chapter2Code.GDScissorTextObjects1= [];
gdjs.Chapter2Code.GDScissorTextObjects2= [];
gdjs.Chapter2Code.GDSpecialBushObjects1= [];
gdjs.Chapter2Code.GDSpecialBushObjects2= [];
gdjs.Chapter2Code.GDBushTextObjects1= [];
gdjs.Chapter2Code.GDBushTextObjects2= [];
gdjs.Chapter2Code.GDSpecialBushTextObjects1= [];
gdjs.Chapter2Code.GDSpecialBushTextObjects2= [];
gdjs.Chapter2Code.GDBombObjects1= [];
gdjs.Chapter2Code.GDBombObjects2= [];
gdjs.Chapter2Code.GDBombTextObjects1= [];
gdjs.Chapter2Code.GDBombTextObjects2= [];
gdjs.Chapter2Code.GDStatueTextObjects1= [];
gdjs.Chapter2Code.GDStatueTextObjects2= [];
gdjs.Chapter2Code.GDXMarksTheSpotObjects1= [];
gdjs.Chapter2Code.GDXMarksTheSpotObjects2= [];
gdjs.Chapter2Code.GDClimbTextObjects1= [];
gdjs.Chapter2Code.GDClimbTextObjects2= [];
gdjs.Chapter2Code.GDKeyTextObjects1= [];
gdjs.Chapter2Code.GDKeyTextObjects2= [];
gdjs.Chapter2Code.GDLadderObjects1= [];
gdjs.Chapter2Code.GDLadderObjects2= [];
gdjs.Chapter2Code.GDFadeObjects1= [];
gdjs.Chapter2Code.GDFadeObjects2= [];
gdjs.Chapter2Code.GDTimer2Objects1= [];
gdjs.Chapter2Code.GDTimer2Objects2= [];


gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBarrierObjects1Objects = Hashtable.newFrom({"Barrier": gdjs.Chapter2Code.GDBarrierObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStone_95959595WallObjects1Objects = Hashtable.newFrom({"Stone_Wall": gdjs.Chapter2Code.GDStone_9595WallObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDLockedDoorObjects1Objects = Hashtable.newFrom({"LockedDoor": gdjs.Chapter2Code.GDLockedDoorObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChestObjects1Objects = Hashtable.newFrom({"Chest": gdjs.Chapter2Code.GDChestObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest2Objects1Objects = Hashtable.newFrom({"Chest2": gdjs.Chapter2Code.GDChest2Objects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest3Objects1Objects = Hashtable.newFrom({"Chest3": gdjs.Chapter2Code.GDChest3Objects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest4Objects1Objects = Hashtable.newFrom({"Chest4": gdjs.Chapter2Code.GDChest4Objects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest5Objects1Objects = Hashtable.newFrom({"Chest5": gdjs.Chapter2Code.GDChest5Objects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStatueObjects1Objects = Hashtable.newFrom({"Statue": gdjs.Chapter2Code.GDStatueObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDScissor_95959595TableObjects1Objects = Hashtable.newFrom({"Scissor_Table": gdjs.Chapter2Code.GDScissor_9595TableObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects = Hashtable.newFrom({"Bush": gdjs.Chapter2Code.GDBushObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDSpecialBushObjects1Objects = Hashtable.newFrom({"SpecialBush": gdjs.Chapter2Code.GDSpecialBushObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBombObjects1Objects = Hashtable.newFrom({"Bomb": gdjs.Chapter2Code.GDBombObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChestInteractObjects1Objects = Hashtable.newFrom({"ChestInteract": gdjs.Chapter2Code.GDChestInteractObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest2InteractObjects1Objects = Hashtable.newFrom({"Chest2Interact": gdjs.Chapter2Code.GDChest2InteractObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest3InteractObjects1Objects = Hashtable.newFrom({"Chest3Interact": gdjs.Chapter2Code.GDChest3InteractObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest4InteractObjects1Objects = Hashtable.newFrom({"Chest4Interact": gdjs.Chapter2Code.GDChest4InteractObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest5InteractObjects1Objects = Hashtable.newFrom({"Chest5Interact": gdjs.Chapter2Code.GDChest5InteractObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDDoorInteractObjects1Objects = Hashtable.newFrom({"DoorInteract": gdjs.Chapter2Code.GDDoorInteractObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest5InteractObjects1Objects = Hashtable.newFrom({"Chest5Interact": gdjs.Chapter2Code.GDChest5InteractObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest5InteractObjects1Objects = Hashtable.newFrom({"Chest5Interact": gdjs.Chapter2Code.GDChest5InteractObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDDoorInteractObjects1Objects = Hashtable.newFrom({"DoorInteract": gdjs.Chapter2Code.GDDoorInteractObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDScissorCollisionObjects1Objects = Hashtable.newFrom({"ScissorCollision": gdjs.Chapter2Code.GDScissorCollisionObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDScissorCollisionObjects1Objects = Hashtable.newFrom({"ScissorCollision": gdjs.Chapter2Code.GDScissorCollisionObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDScissorCollisionObjects1Objects = Hashtable.newFrom({"ScissorCollision": gdjs.Chapter2Code.GDScissorCollisionObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects = Hashtable.newFrom({"Bush": gdjs.Chapter2Code.GDBushObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects = Hashtable.newFrom({"Bush": gdjs.Chapter2Code.GDBushObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDSpecialBushObjects1Objects = Hashtable.newFrom({"SpecialBush": gdjs.Chapter2Code.GDSpecialBushObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects = Hashtable.newFrom({"Bush": gdjs.Chapter2Code.GDBushObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDSpecialBushObjects1Objects = Hashtable.newFrom({"SpecialBush": gdjs.Chapter2Code.GDSpecialBushObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects = Hashtable.newFrom({"Bush": gdjs.Chapter2Code.GDBushObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDSpecialBushObjects1Objects = Hashtable.newFrom({"SpecialBush": gdjs.Chapter2Code.GDSpecialBushObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBombObjects1Objects = Hashtable.newFrom({"Bomb": gdjs.Chapter2Code.GDBombObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBombObjects1Objects = Hashtable.newFrom({"Bomb": gdjs.Chapter2Code.GDBombObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStatueObjects1Objects = Hashtable.newFrom({"Statue": gdjs.Chapter2Code.GDStatueObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStatueObjects1Objects = Hashtable.newFrom({"Statue": gdjs.Chapter2Code.GDStatueObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStatueObjects1Objects = Hashtable.newFrom({"Statue": gdjs.Chapter2Code.GDStatueObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDXMarksTheSpotObjects1Objects = Hashtable.newFrom({"XMarksTheSpot": gdjs.Chapter2Code.GDXMarksTheSpotObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDXMarksTheSpotObjects1Objects = Hashtable.newFrom({"XMarksTheSpot": gdjs.Chapter2Code.GDXMarksTheSpotObjects1});
gdjs.Chapter2Code.asyncCallback20786532 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Chapter2Code.localVariables);
gdjs.copyArray(asyncObjectsList.getObjects("KeyText"), gdjs.Chapter2Code.GDKeyTextObjects2);

{for(var i = 0, len = gdjs.Chapter2Code.GDKeyTextObjects2.length ;i < len;++i) {
    gdjs.Chapter2Code.GDKeyTextObjects2[i].deleteFromScene(runtimeScene);
}
}
gdjs.Chapter2Code.localVariables.length = 0;
}
gdjs.Chapter2Code.idToCallbackMap.set(20786532, gdjs.Chapter2Code.asyncCallback20786532);
gdjs.Chapter2Code.eventsList0 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Chapter2Code.localVariables);
for (const obj of gdjs.Chapter2Code.GDKeyTextObjects1) asyncObjectsList.addObject("KeyText", obj);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(1.5), (runtimeScene) => (gdjs.Chapter2Code.asyncCallback20786532(runtimeScene, asyncObjectsList)), 20786532, asyncObjectsList);
}
}

}


};gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDLadderObjects1Objects = Hashtable.newFrom({"Ladder": gdjs.Chapter2Code.GDLadderObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Chapter2Code.GDPlayerObjects1});
gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDXMarksTheSpotObjects1Objects = Hashtable.newFrom({"XMarksTheSpot": gdjs.Chapter2Code.GDXMarksTheSpotObjects1});
gdjs.Chapter2Code.asyncCallback20791564 = function (runtimeScene, asyncObjectsList) {
asyncObjectsList.restoreLocalVariablesContainers(gdjs.Chapter2Code.localVariables);
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "EndSceneCH2", false);
}
gdjs.Chapter2Code.localVariables.length = 0;
}
gdjs.Chapter2Code.idToCallbackMap.set(20791564, gdjs.Chapter2Code.asyncCallback20791564);
gdjs.Chapter2Code.eventsList1 = function(runtimeScene) {

{


{
{
const asyncObjectsList = new gdjs.LongLivedObjectsList();
asyncObjectsList.backupLocalVariablesContainers(gdjs.Chapter2Code.localVariables);
runtimeScene.getAsyncTasksManager().addTask(gdjs.evtTools.runtimeScene.wait(0.5), (runtimeScene) => (gdjs.Chapter2Code.asyncCallback20791564(runtimeScene, asyncObjectsList)), 20791564, asyncObjectsList);
}
}

}


};gdjs.Chapter2Code.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20739692);
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StartCh2", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).setBoolean(false);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("BombText"), gdjs.Chapter2Code.GDBombTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Chest1Text"), gdjs.Chapter2Code.GDChest1TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Chest2Text"), gdjs.Chapter2Code.GDChest2TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Chest3Text"), gdjs.Chapter2Code.GDChest3TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Chest4Text"), gdjs.Chapter2Code.GDChest4TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Chest5Text"), gdjs.Chapter2Code.GDChest5TextObjects1);
gdjs.copyArray(runtimeScene.getObjects("ClimbText"), gdjs.Chapter2Code.GDClimbTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("DoorText"), gdjs.Chapter2Code.GDDoorTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScissorText"), gdjs.Chapter2Code.GDScissorTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("StatueText"), gdjs.Chapter2Code.GDStatueTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDChest1TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest1TextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDChest2TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest2TextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDChest3TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest3TextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDChest4TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest4TextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDChest5TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest5TextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDDoorTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDDoorTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDScissorTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDScissorTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDBombTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDBombTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDStatueTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDStatueTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDClimbTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDClimbTextObjects1[i].hide();
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "DeathSceneCH2", false);
}
}

}


{


let isConditionTrue_0 = false;
{
{gdjs.evtTools.camera.setCameraZoom(runtimeScene, 5, "", 0);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Barrier"), gdjs.Chapter2Code.GDBarrierObjects1);
gdjs.copyArray(runtimeScene.getObjects("Bomb"), gdjs.Chapter2Code.GDBombObjects1);
gdjs.copyArray(runtimeScene.getObjects("Bush"), gdjs.Chapter2Code.GDBushObjects1);
gdjs.copyArray(runtimeScene.getObjects("Chest"), gdjs.Chapter2Code.GDChestObjects1);
gdjs.copyArray(runtimeScene.getObjects("Chest2"), gdjs.Chapter2Code.GDChest2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Chest3"), gdjs.Chapter2Code.GDChest3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Chest4"), gdjs.Chapter2Code.GDChest4Objects1);
gdjs.copyArray(runtimeScene.getObjects("Chest5"), gdjs.Chapter2Code.GDChest5Objects1);
gdjs.copyArray(runtimeScene.getObjects("LockedDoor"), gdjs.Chapter2Code.GDLockedDoorObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Scissor_Table"), gdjs.Chapter2Code.GDScissor_9595TableObjects1);
gdjs.copyArray(runtimeScene.getObjects("SpecialBush"), gdjs.Chapter2Code.GDSpecialBushObjects1);
gdjs.copyArray(runtimeScene.getObjects("Statue"), gdjs.Chapter2Code.GDStatueObjects1);
gdjs.copyArray(runtimeScene.getObjects("Stone_Wall"), gdjs.Chapter2Code.GDStone_9595WallObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBarrierObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStone_95959595WallObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDLockedDoorObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChestObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest2Objects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest3Objects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest4Objects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest5Objects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStatueObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDScissor_95959595TableObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDSpecialBushObjects1Objects, false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].separateFromObjectsList(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBombObjects1Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("ChestInteract"), gdjs.Chapter2Code.GDChestInteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChestInteractObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Chest1Text"), gdjs.Chapter2Code.GDChest1TextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDChest1TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest1TextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest1Text"), gdjs.Chapter2Code.GDChest1TextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDChest1TextObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDChest1TextObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDChest1TextObjects1[k] = gdjs.Chapter2Code.GDChest1TextObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDChest1TextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDChest1TextObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDChest1TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest1TextObjects1[i].getBehavior("Text").setText("You Got A Note That Says 1: C");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest2Interact"), gdjs.Chapter2Code.GDChest2InteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest2InteractObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Chest2Text"), gdjs.Chapter2Code.GDChest2TextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDChest2TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest2TextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest2Text"), gdjs.Chapter2Code.GDChest2TextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDChest2TextObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDChest2TextObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDChest2TextObjects1[k] = gdjs.Chapter2Code.GDChest2TextObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDChest2TextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDChest2TextObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDChest2TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest2TextObjects1[i].getBehavior("Text").setText("You Got A Note That Says 3: G");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest3Interact"), gdjs.Chapter2Code.GDChest3InteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest3InteractObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Chest3Text"), gdjs.Chapter2Code.GDChest3TextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDChest3TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest3TextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest3Text"), gdjs.Chapter2Code.GDChest3TextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDChest3TextObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDChest3TextObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDChest3TextObjects1[k] = gdjs.Chapter2Code.GDChest3TextObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDChest3TextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDChest3TextObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDChest3TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest3TextObjects1[i].getBehavior("Text").setText("You Got A Note That Says 2: I");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(2).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest4Interact"), gdjs.Chapter2Code.GDChest4InteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest4InteractObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Chest4Text"), gdjs.Chapter2Code.GDChest4TextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDChest4TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest4TextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest4Text"), gdjs.Chapter2Code.GDChest4TextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDChest4TextObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDChest4TextObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDChest4TextObjects1[k] = gdjs.Chapter2Code.GDChest4TextObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDChest4TextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDChest4TextObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDChest4TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest4TextObjects1[i].getBehavior("Text").setText("You Got A Note That Says 4: F");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(3).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest5Interact"), gdjs.Chapter2Code.GDChest5InteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest5InteractObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Chest5Text"), gdjs.Chapter2Code.GDChest5TextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDChest5TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest5TextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest5Text"), gdjs.Chapter2Code.GDChest5TextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDChest5TextObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDChest5TextObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDChest5TextObjects1[k] = gdjs.Chapter2Code.GDChest5TextObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDChest5TextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
}
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Chest5Scene", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DoorInteract"), gdjs.Chapter2Code.GDDoorInteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDDoorInteractObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DoorText"), gdjs.Chapter2Code.GDDoorTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDDoorTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDDoorTextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DoorText"), gdjs.Chapter2Code.GDDoorTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDDoorTextObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDDoorTextObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDDoorTextObjects1[k] = gdjs.Chapter2Code.GDDoorTextObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDDoorTextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDDoorTextObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDDoorTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDDoorTextObjects1[i].getBehavior("Text").setText("You Need A Key To Open This Door");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DoorText"), gdjs.Chapter2Code.GDDoorTextObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDDoorTextObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDDoorTextObjects1[i].isVisible() ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDDoorTextObjects1[k] = gdjs.Chapter2Code.GDDoorTextObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDDoorTextObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DoorInteract"), gdjs.Chapter2Code.GDDoorInteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("LockedDoor"), gdjs.Chapter2Code.GDLockedDoorObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDLockedDoorObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDLockedDoorObjects1[i].deleteFromScene(runtimeScene);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDDoorInteractObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDDoorInteractObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("TopDownMovement").getXVelocity() > 0 ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDPlayerObjects1[k] = gdjs.Chapter2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Right");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("TopDownMovement").getXVelocity() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDPlayerObjects1[k] = gdjs.Chapter2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Left");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("TopDownMovement").getYVelocity() < 0 ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDPlayerObjects1[k] = gdjs.Chapter2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Up");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("TopDownMovement").getYVelocity() > 0 ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDPlayerObjects1[k] = gdjs.Chapter2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Down");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDPlayerObjects1.length;i<l;++i) {
    if ( !(gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("TopDownMovement").isMoving()) ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDPlayerObjects1[k] = gdjs.Chapter2Code.GDPlayerObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDPlayerObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].getBehavior("Animation").setAnimationName("Idle");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest5Interact"), gdjs.Chapter2Code.GDChest5InteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest5InteractObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_0 = false;
{
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(2).getAsBoolean();
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(3).getAsBoolean();
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(1).getAsBoolean();
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
{isConditionTrue_1 = !runtimeScene.getScene().getVariables().getFromIndex(0).getAsBoolean();
}
if(isConditionTrue_1) {
    isConditionTrue_0 = true;
}
}
{
}
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Chest5Text"), gdjs.Chapter2Code.GDChest5TextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDChest5TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest5TextObjects1[i].getBehavior("Text").setText("You Need To Find All The Notes\nTo Open This Chest");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Chest5Interact"), gdjs.Chapter2Code.GDChest5InteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDChest5InteractObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Chest5Text"), gdjs.Chapter2Code.GDChest5TextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDChest5TextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDChest5TextObjects1[i].getBehavior("Text").setText("Press E To Interact");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("DoorInteract"), gdjs.Chapter2Code.GDDoorInteractObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDDoorInteractObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("DoorText"), gdjs.Chapter2Code.GDDoorTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDDoorTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDDoorTextObjects1[i].getBehavior("Text").setText("Press E To Interact");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScissorCollision"), gdjs.Chapter2Code.GDScissorCollisionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDScissorCollisionObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ScissorText"), gdjs.Chapter2Code.GDScissorTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDScissorTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDScissorTextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScissorCollision"), gdjs.Chapter2Code.GDScissorCollisionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDScissorCollisionObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ScissorText"), gdjs.Chapter2Code.GDScissorTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDScissorTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDScissorTextObjects1[i].getBehavior("Text").setText("You Obtainted Scissors");
}
}
{runtimeScene.getScene().getVariables().getFromIndex(4).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("ScissorCollision"), gdjs.Chapter2Code.GDScissorCollisionObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDScissorCollisionObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ScissorText"), gdjs.Chapter2Code.GDScissorTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDScissorTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDScissorTextObjects1[i].getBehavior("Text").setText("Press E To Interact");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bush"), gdjs.Chapter2Code.GDBushObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDBushObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDBushObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDBushObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bush"), gdjs.Chapter2Code.GDBushObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BushText"), gdjs.Chapter2Code.GDBushTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDBushTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDBushTextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("SpecialBush"), gdjs.Chapter2Code.GDSpecialBushObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDSpecialBushObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SpecialBushText"), gdjs.Chapter2Code.GDSpecialBushTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDSpecialBushTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDSpecialBushTextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bush"), gdjs.Chapter2Code.GDBushObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = !runtimeScene.getScene().getVariables().getFromIndex(4).getAsBoolean();
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BushText"), gdjs.Chapter2Code.GDBushTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDBushTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDBushTextObjects1[i].getBehavior("Text").setText("You Need Scissors To Cut This");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("SpecialBush"), gdjs.Chapter2Code.GDSpecialBushObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDSpecialBushObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "e");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDSpecialBushObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDSpecialBushObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDSpecialBushObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bush"), gdjs.Chapter2Code.GDBushObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBushObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BushText"), gdjs.Chapter2Code.GDBushTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDBushTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDBushTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDBushTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDBushTextObjects1[i].getBehavior("Text").setText("Press E To Cut");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("SpecialBush"), gdjs.Chapter2Code.GDSpecialBushObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDSpecialBushObjects1Objects, true, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("SpecialBushText"), gdjs.Chapter2Code.GDSpecialBushTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDSpecialBushTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDSpecialBushTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDSpecialBushTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDSpecialBushTextObjects1[i].getBehavior("Text").setText("Press E To Cut");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bomb"), gdjs.Chapter2Code.GDBombObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBombObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyJustPressed(runtimeScene, "e");
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDBombObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDBombObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDBombObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(5).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Bomb"), gdjs.Chapter2Code.GDBombObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDBombObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("BombText"), gdjs.Chapter2Code.GDBombTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDBombTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDBombTextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Statue"), gdjs.Chapter2Code.GDStatueObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(5).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStatueObjects1Objects, false, runtimeScene, false);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StatueText"), gdjs.Chapter2Code.GDStatueTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDStatueTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDStatueTextObjects1[i].hide(false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Statue"), gdjs.Chapter2Code.GDStatueObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(5).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStatueObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDStatueObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDStatueObjects1[i].getBehavior("Animation").getAnimationName() == "Default" ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDStatueObjects1[k] = gdjs.Chapter2Code.GDStatueObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDStatueObjects1.length = k;
}
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDStatueObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDStatueObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDStatueObjects1[i].getBehavior("Animation").setAnimationName("Explosion");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Statue"), gdjs.Chapter2Code.GDStatueObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDStatueObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDStatueObjects1[i].getBehavior("Animation").getAnimationName() == "Explosion" ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDStatueObjects1[k] = gdjs.Chapter2Code.GDStatueObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDStatueObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("StatueText"), gdjs.Chapter2Code.GDStatueTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDStatueTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDStatueTextObjects1[i].getBehavior("Text").setText("Press E To Pick Up Ladder");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("Statue"), gdjs.Chapter2Code.GDStatueObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDStatueObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDStatueObjects1[i].getBehavior("Animation").getAnimationName() == "Explosion" ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDStatueObjects1[k] = gdjs.Chapter2Code.GDStatueObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDStatueObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDStatueObjects1Objects, false, runtimeScene, false);
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Chapter2Code.GDStatueObjects1 */
gdjs.copyArray(runtimeScene.getObjects("StatueText"), gdjs.Chapter2Code.GDStatueTextObjects1);
{runtimeScene.getScene().getVariables().getFromIndex(6).setBoolean(true);
}
{for(var i = 0, len = gdjs.Chapter2Code.GDStatueObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDStatueObjects1[i].getBehavior("Animation").setAnimationName("Empty");
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDStatueTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDStatueTextObjects1[i].getBehavior("Text").setText("You Got A Ladder");
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20782940);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].setPosition(935,720);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("XMarksTheSpot"), gdjs.Chapter2Code.GDXMarksTheSpotObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDXMarksTheSpotObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(6).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.wasKeyReleased(runtimeScene, "e");
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(7).setBoolean(true);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("XMarksTheSpot"), gdjs.Chapter2Code.GDXMarksTheSpotObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDXMarksTheSpotObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(6).getAsBoolean();
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ClimbText"), gdjs.Chapter2Code.GDClimbTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDClimbTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDClimbTextObjects1[i].hide(false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(20785572);
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("KeyText"), gdjs.Chapter2Code.GDKeyTextObjects1);
gdjs.copyArray(runtimeScene.getObjects("Ladder"), gdjs.Chapter2Code.GDLadderObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDKeyTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDKeyTextObjects1[i].hide();
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDLadderObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDLadderObjects1[i].deleteFromScene(runtimeScene);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getGame().getVariables().getFromIndex(0).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("KeyText"), gdjs.Chapter2Code.GDKeyTextObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDKeyTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDKeyTextObjects1[i].hide(false);
}
}

{ //Subevents
gdjs.Chapter2Code.eventsList0(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("ClimbText"), gdjs.Chapter2Code.GDClimbTextObjects1);
gdjs.Chapter2Code.GDLadderObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDLadderObjects1Objects, 1024, -16, "");
}
{for(var i = 0, len = gdjs.Chapter2Code.GDClimbTextObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDClimbTextObjects1[i].getBehavior("Text").setText("Press E To Climb");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Chapter2Code.GDPlayerObjects1);
gdjs.copyArray(runtimeScene.getObjects("XMarksTheSpot"), gdjs.Chapter2Code.GDXMarksTheSpotObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getScene().getVariables().getFromIndex(7).getAsBoolean();
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "e");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDPlayerObjects1Objects, gdjs.Chapter2Code.mapOfGDgdjs_9546Chapter2Code_9546GDXMarksTheSpotObjects1Objects, false, runtimeScene, false);
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fade"), gdjs.Chapter2Code.GDFadeObjects1);
/* Reuse gdjs.Chapter2Code.GDPlayerObjects1 */
{for(var i = 0, len = gdjs.Chapter2Code.GDPlayerObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDPlayerObjects1[i].activateBehavior("TopDownMovement", false);
}
}
{for(var i = 0, len = gdjs.Chapter2Code.GDFadeObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDFadeObjects1[i].getBehavior("Tween").addObjectOpacityTween2("FadeIn", 255, "linear", 2, false);
}
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Fade"), gdjs.Chapter2Code.GDFadeObjects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDFadeObjects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDFadeObjects1[i].getBehavior("Opacity").setOpacity(0);
}
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Timer2"), gdjs.Chapter2Code.GDTimer2Objects1);
{for(var i = 0, len = gdjs.Chapter2Code.GDTimer2Objects1.length ;i < len;++i) {
    gdjs.Chapter2Code.GDTimer2Objects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.floor(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() / 60)) + ":" + gdjs.evtTools.string.strRepeat("0", 2 - gdjs.evtTools.string.strLen(gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber(), 60))))) + gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber(), 60))));
}
}
{runtimeScene.getGame().getVariables().getFromIndex(1).sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Fade"), gdjs.Chapter2Code.GDFadeObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chapter2Code.GDFadeObjects1.length;i<l;++i) {
    if ( gdjs.Chapter2Code.GDFadeObjects1[i].getBehavior("Opacity").getOpacity() == 255 ) {
        isConditionTrue_0 = true;
        gdjs.Chapter2Code.GDFadeObjects1[k] = gdjs.Chapter2Code.GDFadeObjects1[i];
        ++k;
    }
}
gdjs.Chapter2Code.GDFadeObjects1.length = k;
if (isConditionTrue_0) {

{ //Subevents
gdjs.Chapter2Code.eventsList1(runtimeScene);} //End of subevents
}

}


};

gdjs.Chapter2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Chapter2Code.GDWooden_9595FloorObjects1.length = 0;
gdjs.Chapter2Code.GDWooden_9595FloorObjects2.length = 0;
gdjs.Chapter2Code.GDStone_9595WallObjects1.length = 0;
gdjs.Chapter2Code.GDStone_9595WallObjects2.length = 0;
gdjs.Chapter2Code.GDPlayerObjects1.length = 0;
gdjs.Chapter2Code.GDPlayerObjects2.length = 0;
gdjs.Chapter2Code.GDBarrierObjects1.length = 0;
gdjs.Chapter2Code.GDBarrierObjects2.length = 0;
gdjs.Chapter2Code.GDTorchObjects1.length = 0;
gdjs.Chapter2Code.GDTorchObjects2.length = 0;
gdjs.Chapter2Code.GDLockedDoorObjects1.length = 0;
gdjs.Chapter2Code.GDLockedDoorObjects2.length = 0;
gdjs.Chapter2Code.GDChestObjects1.length = 0;
gdjs.Chapter2Code.GDChestObjects2.length = 0;
gdjs.Chapter2Code.GDChestInteractObjects1.length = 0;
gdjs.Chapter2Code.GDChestInteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest2Objects1.length = 0;
gdjs.Chapter2Code.GDChest2Objects2.length = 0;
gdjs.Chapter2Code.GDChest2InteractObjects1.length = 0;
gdjs.Chapter2Code.GDChest2InteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest1TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest1TextObjects2.length = 0;
gdjs.Chapter2Code.GDChest2TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest2TextObjects2.length = 0;
gdjs.Chapter2Code.GDChest3TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest3TextObjects2.length = 0;
gdjs.Chapter2Code.GDChest4TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest4TextObjects2.length = 0;
gdjs.Chapter2Code.GDChest3InteractObjects1.length = 0;
gdjs.Chapter2Code.GDChest3InteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest4InteractObjects1.length = 0;
gdjs.Chapter2Code.GDChest4InteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest3Objects1.length = 0;
gdjs.Chapter2Code.GDChest3Objects2.length = 0;
gdjs.Chapter2Code.GDChest4Objects1.length = 0;
gdjs.Chapter2Code.GDChest4Objects2.length = 0;
gdjs.Chapter2Code.GDChest5Objects1.length = 0;
gdjs.Chapter2Code.GDChest5Objects2.length = 0;
gdjs.Chapter2Code.GDChest5InteractObjects1.length = 0;
gdjs.Chapter2Code.GDChest5InteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest5TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest5TextObjects2.length = 0;
gdjs.Chapter2Code.GDDoorInteractObjects1.length = 0;
gdjs.Chapter2Code.GDDoorInteractObjects2.length = 0;
gdjs.Chapter2Code.GDDoorTextObjects1.length = 0;
gdjs.Chapter2Code.GDDoorTextObjects2.length = 0;
gdjs.Chapter2Code.GDStatueObjects1.length = 0;
gdjs.Chapter2Code.GDStatueObjects2.length = 0;
gdjs.Chapter2Code.GDScissor_9595TableObjects1.length = 0;
gdjs.Chapter2Code.GDScissor_9595TableObjects2.length = 0;
gdjs.Chapter2Code.GDScissorCollisionObjects1.length = 0;
gdjs.Chapter2Code.GDScissorCollisionObjects2.length = 0;
gdjs.Chapter2Code.GDBushObjects1.length = 0;
gdjs.Chapter2Code.GDBushObjects2.length = 0;
gdjs.Chapter2Code.GDScissorTextObjects1.length = 0;
gdjs.Chapter2Code.GDScissorTextObjects2.length = 0;
gdjs.Chapter2Code.GDSpecialBushObjects1.length = 0;
gdjs.Chapter2Code.GDSpecialBushObjects2.length = 0;
gdjs.Chapter2Code.GDBushTextObjects1.length = 0;
gdjs.Chapter2Code.GDBushTextObjects2.length = 0;
gdjs.Chapter2Code.GDSpecialBushTextObjects1.length = 0;
gdjs.Chapter2Code.GDSpecialBushTextObjects2.length = 0;
gdjs.Chapter2Code.GDBombObjects1.length = 0;
gdjs.Chapter2Code.GDBombObjects2.length = 0;
gdjs.Chapter2Code.GDBombTextObjects1.length = 0;
gdjs.Chapter2Code.GDBombTextObjects2.length = 0;
gdjs.Chapter2Code.GDStatueTextObjects1.length = 0;
gdjs.Chapter2Code.GDStatueTextObjects2.length = 0;
gdjs.Chapter2Code.GDXMarksTheSpotObjects1.length = 0;
gdjs.Chapter2Code.GDXMarksTheSpotObjects2.length = 0;
gdjs.Chapter2Code.GDClimbTextObjects1.length = 0;
gdjs.Chapter2Code.GDClimbTextObjects2.length = 0;
gdjs.Chapter2Code.GDKeyTextObjects1.length = 0;
gdjs.Chapter2Code.GDKeyTextObjects2.length = 0;
gdjs.Chapter2Code.GDLadderObjects1.length = 0;
gdjs.Chapter2Code.GDLadderObjects2.length = 0;
gdjs.Chapter2Code.GDFadeObjects1.length = 0;
gdjs.Chapter2Code.GDFadeObjects2.length = 0;
gdjs.Chapter2Code.GDTimer2Objects1.length = 0;
gdjs.Chapter2Code.GDTimer2Objects2.length = 0;

gdjs.Chapter2Code.eventsList2(runtimeScene);
gdjs.Chapter2Code.GDWooden_9595FloorObjects1.length = 0;
gdjs.Chapter2Code.GDWooden_9595FloorObjects2.length = 0;
gdjs.Chapter2Code.GDStone_9595WallObjects1.length = 0;
gdjs.Chapter2Code.GDStone_9595WallObjects2.length = 0;
gdjs.Chapter2Code.GDPlayerObjects1.length = 0;
gdjs.Chapter2Code.GDPlayerObjects2.length = 0;
gdjs.Chapter2Code.GDBarrierObjects1.length = 0;
gdjs.Chapter2Code.GDBarrierObjects2.length = 0;
gdjs.Chapter2Code.GDTorchObjects1.length = 0;
gdjs.Chapter2Code.GDTorchObjects2.length = 0;
gdjs.Chapter2Code.GDLockedDoorObjects1.length = 0;
gdjs.Chapter2Code.GDLockedDoorObjects2.length = 0;
gdjs.Chapter2Code.GDChestObjects1.length = 0;
gdjs.Chapter2Code.GDChestObjects2.length = 0;
gdjs.Chapter2Code.GDChestInteractObjects1.length = 0;
gdjs.Chapter2Code.GDChestInteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest2Objects1.length = 0;
gdjs.Chapter2Code.GDChest2Objects2.length = 0;
gdjs.Chapter2Code.GDChest2InteractObjects1.length = 0;
gdjs.Chapter2Code.GDChest2InteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest1TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest1TextObjects2.length = 0;
gdjs.Chapter2Code.GDChest2TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest2TextObjects2.length = 0;
gdjs.Chapter2Code.GDChest3TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest3TextObjects2.length = 0;
gdjs.Chapter2Code.GDChest4TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest4TextObjects2.length = 0;
gdjs.Chapter2Code.GDChest3InteractObjects1.length = 0;
gdjs.Chapter2Code.GDChest3InteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest4InteractObjects1.length = 0;
gdjs.Chapter2Code.GDChest4InteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest3Objects1.length = 0;
gdjs.Chapter2Code.GDChest3Objects2.length = 0;
gdjs.Chapter2Code.GDChest4Objects1.length = 0;
gdjs.Chapter2Code.GDChest4Objects2.length = 0;
gdjs.Chapter2Code.GDChest5Objects1.length = 0;
gdjs.Chapter2Code.GDChest5Objects2.length = 0;
gdjs.Chapter2Code.GDChest5InteractObjects1.length = 0;
gdjs.Chapter2Code.GDChest5InteractObjects2.length = 0;
gdjs.Chapter2Code.GDChest5TextObjects1.length = 0;
gdjs.Chapter2Code.GDChest5TextObjects2.length = 0;
gdjs.Chapter2Code.GDDoorInteractObjects1.length = 0;
gdjs.Chapter2Code.GDDoorInteractObjects2.length = 0;
gdjs.Chapter2Code.GDDoorTextObjects1.length = 0;
gdjs.Chapter2Code.GDDoorTextObjects2.length = 0;
gdjs.Chapter2Code.GDStatueObjects1.length = 0;
gdjs.Chapter2Code.GDStatueObjects2.length = 0;
gdjs.Chapter2Code.GDScissor_9595TableObjects1.length = 0;
gdjs.Chapter2Code.GDScissor_9595TableObjects2.length = 0;
gdjs.Chapter2Code.GDScissorCollisionObjects1.length = 0;
gdjs.Chapter2Code.GDScissorCollisionObjects2.length = 0;
gdjs.Chapter2Code.GDBushObjects1.length = 0;
gdjs.Chapter2Code.GDBushObjects2.length = 0;
gdjs.Chapter2Code.GDScissorTextObjects1.length = 0;
gdjs.Chapter2Code.GDScissorTextObjects2.length = 0;
gdjs.Chapter2Code.GDSpecialBushObjects1.length = 0;
gdjs.Chapter2Code.GDSpecialBushObjects2.length = 0;
gdjs.Chapter2Code.GDBushTextObjects1.length = 0;
gdjs.Chapter2Code.GDBushTextObjects2.length = 0;
gdjs.Chapter2Code.GDSpecialBushTextObjects1.length = 0;
gdjs.Chapter2Code.GDSpecialBushTextObjects2.length = 0;
gdjs.Chapter2Code.GDBombObjects1.length = 0;
gdjs.Chapter2Code.GDBombObjects2.length = 0;
gdjs.Chapter2Code.GDBombTextObjects1.length = 0;
gdjs.Chapter2Code.GDBombTextObjects2.length = 0;
gdjs.Chapter2Code.GDStatueTextObjects1.length = 0;
gdjs.Chapter2Code.GDStatueTextObjects2.length = 0;
gdjs.Chapter2Code.GDXMarksTheSpotObjects1.length = 0;
gdjs.Chapter2Code.GDXMarksTheSpotObjects2.length = 0;
gdjs.Chapter2Code.GDClimbTextObjects1.length = 0;
gdjs.Chapter2Code.GDClimbTextObjects2.length = 0;
gdjs.Chapter2Code.GDKeyTextObjects1.length = 0;
gdjs.Chapter2Code.GDKeyTextObjects2.length = 0;
gdjs.Chapter2Code.GDLadderObjects1.length = 0;
gdjs.Chapter2Code.GDLadderObjects2.length = 0;
gdjs.Chapter2Code.GDFadeObjects1.length = 0;
gdjs.Chapter2Code.GDFadeObjects2.length = 0;
gdjs.Chapter2Code.GDTimer2Objects1.length = 0;
gdjs.Chapter2Code.GDTimer2Objects2.length = 0;


return;

}

gdjs['Chapter2Code'] = gdjs.Chapter2Code;
