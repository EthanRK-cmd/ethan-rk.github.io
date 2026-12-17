gdjs.DeathSceneCH2Code = {};
gdjs.DeathSceneCH2Code.localVariables = [];
gdjs.DeathSceneCH2Code.idToCallbackMap = new Map();
gdjs.DeathSceneCH2Code.GDYou_9595DiedObjects1= [];
gdjs.DeathSceneCH2Code.GDYou_9595DiedObjects2= [];
gdjs.DeathSceneCH2Code.GDRetryObjects1= [];
gdjs.DeathSceneCH2Code.GDRetryObjects2= [];
gdjs.DeathSceneCH2Code.GDMenuObjects1= [];
gdjs.DeathSceneCH2Code.GDMenuObjects2= [];


gdjs.DeathSceneCH2Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Retry"), gdjs.DeathSceneCH2Code.GDRetryObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DeathSceneCH2Code.GDRetryObjects1.length;i<l;++i) {
    if ( gdjs.DeathSceneCH2Code.GDRetryObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DeathSceneCH2Code.GDRetryObjects1[k] = gdjs.DeathSceneCH2Code.GDRetryObjects1[i];
        ++k;
    }
}
gdjs.DeathSceneCH2Code.GDRetryObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Chapter2", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(300);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(false);
}
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(300);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Menu"), gdjs.DeathSceneCH2Code.GDMenuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.DeathSceneCH2Code.GDMenuObjects1.length;i<l;++i) {
    if ( gdjs.DeathSceneCH2Code.GDMenuObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.DeathSceneCH2Code.GDMenuObjects1[k] = gdjs.DeathSceneCH2Code.GDMenuObjects1[i];
        ++k;
    }
}
gdjs.DeathSceneCH2Code.GDMenuObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
}
}

}


};

gdjs.DeathSceneCH2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.DeathSceneCH2Code.GDYou_9595DiedObjects1.length = 0;
gdjs.DeathSceneCH2Code.GDYou_9595DiedObjects2.length = 0;
gdjs.DeathSceneCH2Code.GDRetryObjects1.length = 0;
gdjs.DeathSceneCH2Code.GDRetryObjects2.length = 0;
gdjs.DeathSceneCH2Code.GDMenuObjects1.length = 0;
gdjs.DeathSceneCH2Code.GDMenuObjects2.length = 0;

gdjs.DeathSceneCH2Code.eventsList0(runtimeScene);
gdjs.DeathSceneCH2Code.GDYou_9595DiedObjects1.length = 0;
gdjs.DeathSceneCH2Code.GDYou_9595DiedObjects2.length = 0;
gdjs.DeathSceneCH2Code.GDRetryObjects1.length = 0;
gdjs.DeathSceneCH2Code.GDRetryObjects2.length = 0;
gdjs.DeathSceneCH2Code.GDMenuObjects1.length = 0;
gdjs.DeathSceneCH2Code.GDMenuObjects2.length = 0;


return;

}

gdjs['DeathSceneCH2Code'] = gdjs.DeathSceneCH2Code;
