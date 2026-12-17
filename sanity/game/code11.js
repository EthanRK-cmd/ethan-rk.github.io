gdjs.HowToPlayCH3Code = {};
gdjs.HowToPlayCH3Code.localVariables = [];
gdjs.HowToPlayCH3Code.idToCallbackMap = new Map();
gdjs.HowToPlayCH3Code.GDHow_9595to_9595playObjects1= [];
gdjs.HowToPlayCH3Code.GDHow_9595to_9595playObjects2= [];
gdjs.HowToPlayCH3Code.GDmoving_9595controlsObjects1= [];
gdjs.HowToPlayCH3Code.GDmoving_9595controlsObjects2= [];
gdjs.HowToPlayCH3Code.GDinteractingObjects1= [];
gdjs.HowToPlayCH3Code.GDinteractingObjects2= [];
gdjs.HowToPlayCH3Code.GDclosingObjects1= [];
gdjs.HowToPlayCH3Code.GDclosingObjects2= [];
gdjs.HowToPlayCH3Code.GDfloor_9595backroundObjects1= [];
gdjs.HowToPlayCH3Code.GDfloor_9595backroundObjects2= [];
gdjs.HowToPlayCH3Code.GDBackObjects1= [];
gdjs.HowToPlayCH3Code.GDBackObjects2= [];
gdjs.HowToPlayCH3Code.GDLightning_9595boltObjects1= [];
gdjs.HowToPlayCH3Code.GDLightning_9595boltObjects2= [];
gdjs.HowToPlayCH3Code.GDBazookaObjects1= [];
gdjs.HowToPlayCH3Code.GDBazookaObjects2= [];
gdjs.HowToPlayCH3Code.GDsolveObjects1= [];
gdjs.HowToPlayCH3Code.GDsolveObjects2= [];
gdjs.HowToPlayCH3Code.GDHave_9595funObjects1= [];
gdjs.HowToPlayCH3Code.GDHave_9595funObjects2= [];
gdjs.HowToPlayCH3Code.GDgoal_9595textObjects1= [];
gdjs.HowToPlayCH3Code.GDgoal_9595textObjects2= [];
gdjs.HowToPlayCH3Code.GDlineObjects1= [];
gdjs.HowToPlayCH3Code.GDlineObjects2= [];


gdjs.HowToPlayCH3Code.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Back"), gdjs.HowToPlayCH3Code.GDBackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.HowToPlayCH3Code.GDBackObjects1.length;i<l;++i) {
    if ( gdjs.HowToPlayCH3Code.GDBackObjects1[i].IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.HowToPlayCH3Code.GDBackObjects1[k] = gdjs.HowToPlayCH3Code.GDBackObjects1[i];
        ++k;
    }
}
gdjs.HowToPlayCH3Code.GDBackObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "StartCH3", false);
}
}

}


};

gdjs.HowToPlayCH3Code.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.HowToPlayCH3Code.GDHow_9595to_9595playObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDHow_9595to_9595playObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDmoving_9595controlsObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDmoving_9595controlsObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDinteractingObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDinteractingObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDclosingObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDclosingObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDfloor_9595backroundObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDfloor_9595backroundObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDBackObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDBackObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDLightning_9595boltObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDLightning_9595boltObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDBazookaObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDBazookaObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDsolveObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDsolveObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDHave_9595funObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDHave_9595funObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDgoal_9595textObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDgoal_9595textObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDlineObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDlineObjects2.length = 0;

gdjs.HowToPlayCH3Code.eventsList0(runtimeScene);
gdjs.HowToPlayCH3Code.GDHow_9595to_9595playObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDHow_9595to_9595playObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDmoving_9595controlsObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDmoving_9595controlsObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDinteractingObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDinteractingObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDclosingObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDclosingObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDfloor_9595backroundObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDfloor_9595backroundObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDBackObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDBackObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDLightning_9595boltObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDLightning_9595boltObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDBazookaObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDBazookaObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDsolveObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDsolveObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDHave_9595funObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDHave_9595funObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDgoal_9595textObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDgoal_9595textObjects2.length = 0;
gdjs.HowToPlayCH3Code.GDlineObjects1.length = 0;
gdjs.HowToPlayCH3Code.GDlineObjects2.length = 0;


return;

}

gdjs['HowToPlayCH3Code'] = gdjs.HowToPlayCH3Code;
