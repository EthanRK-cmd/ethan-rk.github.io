gdjs.StartCh2Code = {};
gdjs.StartCh2Code.localVariables = [];
gdjs.StartCh2Code.idToCallbackMap = new Map();
gdjs.StartCh2Code.GDTitleObjects1= [];
gdjs.StartCh2Code.GDTitleObjects2= [];
gdjs.StartCh2Code.GDPlayButtonObjects1= [];
gdjs.StartCh2Code.GDPlayButtonObjects2= [];


gdjs.StartCh2Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("PlayButton"), gdjs.StartCh2Code.GDPlayButtonObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.StartCh2Code.GDPlayButtonObjects1.length;i<l;++i) {
    if ( gdjs.StartCh2Code.GDPlayButtonObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.StartCh2Code.GDPlayButtonObjects1[k] = gdjs.StartCh2Code.GDPlayButtonObjects1[i];
        ++k;
    }
}
gdjs.StartCh2Code.GDPlayButtonObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Chapter2", false);
}
}

}


};

gdjs.StartCh2Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.StartCh2Code.GDTitleObjects1.length = 0;
gdjs.StartCh2Code.GDTitleObjects2.length = 0;
gdjs.StartCh2Code.GDPlayButtonObjects1.length = 0;
gdjs.StartCh2Code.GDPlayButtonObjects2.length = 0;

gdjs.StartCh2Code.eventsList0(runtimeScene);
gdjs.StartCh2Code.GDTitleObjects1.length = 0;
gdjs.StartCh2Code.GDTitleObjects2.length = 0;
gdjs.StartCh2Code.GDPlayButtonObjects1.length = 0;
gdjs.StartCh2Code.GDPlayButtonObjects2.length = 0;


return;

}

gdjs['StartCh2Code'] = gdjs.StartCh2Code;
