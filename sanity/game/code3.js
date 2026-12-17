gdjs.EndSceneCH2Code = {};
gdjs.EndSceneCH2Code.localVariables = [];
gdjs.EndSceneCH2Code.idToCallbackMap = new Map();
gdjs.EndSceneCH2Code.GDEscapedTextObjects1= [];
gdjs.EndSceneCH2Code.GDEscapedTextObjects2= [];
gdjs.EndSceneCH2Code.GDTimeObjects1= [];
gdjs.EndSceneCH2Code.GDTimeObjects2= [];
gdjs.EndSceneCH2Code.GDMenuObjects1= [];
gdjs.EndSceneCH2Code.GDMenuObjects2= [];


gdjs.EndSceneCH2Code.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Time"), gdjs.EndSceneCH2Code.GDTimeObjects1);
{for(var i = 0, len = gdjs.EndSceneCH2Code.GDTimeObjects1.length ;i < len;++i) {
    gdjs.EndSceneCH2Code.GDTimeObjects1[i].getBehavior("Text").setText("Your Time: " + gdjs.evtTools.common.toString(Math.floor(runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber() / 60)) + ":" + gdjs.evtTools.string.strRepeat("0", 2 - gdjs.evtTools.string.strLen(gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber(), 60))))) + gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(2).getAsNumber(), 60))));
}
}
}

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getGame().getVariables().getFromIndex(2).setNumber(300 - runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Menu"), gdjs.EndSceneCH2Code.GDMenuObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EndSceneCH2Code.GDMenuObjects1.length;i<l;++i) {
    if ( gdjs.EndSceneCH2Code.GDMenuObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.EndSceneCH2Code.GDMenuObjects1[k] = gdjs.EndSceneCH2Code.GDMenuObjects1[i];
        ++k;
    }
}
gdjs.EndSceneCH2Code.GDMenuObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "MainMenu", false);
}
}

}


};

gdjs.EndSceneCH2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.EndSceneCH2Code.GDEscapedTextObjects1.length = 0;
gdjs.EndSceneCH2Code.GDEscapedTextObjects2.length = 0;
gdjs.EndSceneCH2Code.GDTimeObjects1.length = 0;
gdjs.EndSceneCH2Code.GDTimeObjects2.length = 0;
gdjs.EndSceneCH2Code.GDMenuObjects1.length = 0;
gdjs.EndSceneCH2Code.GDMenuObjects2.length = 0;

gdjs.EndSceneCH2Code.eventsList0(runtimeScene);
gdjs.EndSceneCH2Code.GDEscapedTextObjects1.length = 0;
gdjs.EndSceneCH2Code.GDEscapedTextObjects2.length = 0;
gdjs.EndSceneCH2Code.GDTimeObjects1.length = 0;
gdjs.EndSceneCH2Code.GDTimeObjects2.length = 0;
gdjs.EndSceneCH2Code.GDMenuObjects1.length = 0;
gdjs.EndSceneCH2Code.GDMenuObjects2.length = 0;


return;

}

gdjs['EndSceneCH2Code'] = gdjs.EndSceneCH2Code;
