gdjs.Chest5SceneCode = {};
gdjs.Chest5SceneCode.localVariables = [];
gdjs.Chest5SceneCode.idToCallbackMap = new Map();
gdjs.Chest5SceneCode.GDInput1Objects1= [];
gdjs.Chest5SceneCode.GDInput1Objects2= [];
gdjs.Chest5SceneCode.GDInput2Objects1= [];
gdjs.Chest5SceneCode.GDInput2Objects2= [];
gdjs.Chest5SceneCode.GDInput3Objects1= [];
gdjs.Chest5SceneCode.GDInput3Objects2= [];
gdjs.Chest5SceneCode.GDInput4Objects1= [];
gdjs.Chest5SceneCode.GDInput4Objects2= [];
gdjs.Chest5SceneCode.GDInput1UpObjects1= [];
gdjs.Chest5SceneCode.GDInput1UpObjects2= [];
gdjs.Chest5SceneCode.GDInput1DownObjects1= [];
gdjs.Chest5SceneCode.GDInput1DownObjects2= [];
gdjs.Chest5SceneCode.GDInput2UpObjects1= [];
gdjs.Chest5SceneCode.GDInput2UpObjects2= [];
gdjs.Chest5SceneCode.GDInput2DownObjects1= [];
gdjs.Chest5SceneCode.GDInput2DownObjects2= [];
gdjs.Chest5SceneCode.GDInput3UpObjects1= [];
gdjs.Chest5SceneCode.GDInput3UpObjects2= [];
gdjs.Chest5SceneCode.GDInput3DownObjects1= [];
gdjs.Chest5SceneCode.GDInput3DownObjects2= [];
gdjs.Chest5SceneCode.GDInput4UpObjects1= [];
gdjs.Chest5SceneCode.GDInput4UpObjects2= [];
gdjs.Chest5SceneCode.GDInput4DownObjects1= [];
gdjs.Chest5SceneCode.GDInput4DownObjects2= [];
gdjs.Chest5SceneCode.GDExitObjects1= [];
gdjs.Chest5SceneCode.GDExitObjects2= [];
gdjs.Chest5SceneCode.GDOpenObjects1= [];
gdjs.Chest5SceneCode.GDOpenObjects2= [];
gdjs.Chest5SceneCode.GDBackgroundObjects1= [];
gdjs.Chest5SceneCode.GDBackgroundObjects2= [];
gdjs.Chest5SceneCode.GDPaperObjects1= [];
gdjs.Chest5SceneCode.GDPaperObjects2= [];
gdjs.Chest5SceneCode.GD_95951_9595_9595_9595CObjects1= [];
gdjs.Chest5SceneCode.GD_95951_9595_9595_9595CObjects2= [];
gdjs.Chest5SceneCode.GD_95952_9595_9595_9595IObjects1= [];
gdjs.Chest5SceneCode.GD_95952_9595_9595_9595IObjects2= [];
gdjs.Chest5SceneCode.GD_95953_9595_9595_9595GObjects1= [];
gdjs.Chest5SceneCode.GD_95953_9595_9595_9595GObjects2= [];
gdjs.Chest5SceneCode.GD_95954_9595_9595_9595FObjects1= [];
gdjs.Chest5SceneCode.GD_95954_9595_9595_9595FObjects2= [];
gdjs.Chest5SceneCode.GDTimer2Objects1= [];
gdjs.Chest5SceneCode.GDTimer2Objects2= [];


gdjs.Chest5SceneCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Input1"), gdjs.Chest5SceneCode.GDInput1Objects1);
gdjs.copyArray(runtimeScene.getObjects("Input2"), gdjs.Chest5SceneCode.GDInput2Objects1);
gdjs.copyArray(runtimeScene.getObjects("Input3"), gdjs.Chest5SceneCode.GDInput3Objects1);
gdjs.copyArray(runtimeScene.getObjects("Input4"), gdjs.Chest5SceneCode.GDInput4Objects1);
{for(var i = 0, len = gdjs.Chest5SceneCode.GDInput1Objects1.length ;i < len;++i) {
    gdjs.Chest5SceneCode.GDInput1Objects1[i].getBehavior("Text").setText("" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(0))));
}
}
{for(var i = 0, len = gdjs.Chest5SceneCode.GDInput2Objects1.length ;i < len;++i) {
    gdjs.Chest5SceneCode.GDInput2Objects1[i].getBehavior("Text").setText("" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(1))));
}
}
{for(var i = 0, len = gdjs.Chest5SceneCode.GDInput3Objects1.length ;i < len;++i) {
    gdjs.Chest5SceneCode.GDInput3Objects1[i].getBehavior("Text").setText("" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(2))));
}
}
{for(var i = 0, len = gdjs.Chest5SceneCode.GDInput4Objects1.length ;i < len;++i) {
    gdjs.Chest5SceneCode.GDInput4Objects1[i].getBehavior("Text").setText("" + gdjs.evtTools.common.toString(gdjs.evtTools.variable.getVariableNumber(runtimeScene.getScene().getVariables().getFromIndex(3))));
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input1Up"), gdjs.Chest5SceneCode.GDInput1UpObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput1UpObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput1UpObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput1UpObjects1[k] = gdjs.Chest5SceneCode.GDInput1UpObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput1UpObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input1Up"), gdjs.Chest5SceneCode.GDInput1UpObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 10);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput1UpObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput1UpObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput1UpObjects1[k] = gdjs.Chest5SceneCode.GDInput1UpObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput1UpObjects1.length = k;
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input1Down"), gdjs.Chest5SceneCode.GDInput1DownObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput1DownObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput1DownObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput1DownObjects1[k] = gdjs.Chest5SceneCode.GDInput1DownObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput1DownObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).sub(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input1Down"), gdjs.Chest5SceneCode.GDInput1DownObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 0);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput1DownObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput1DownObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput1DownObjects1[k] = gdjs.Chest5SceneCode.GDInput1DownObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput1DownObjects1.length = k;
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(0).setNumber(9);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input2Up"), gdjs.Chest5SceneCode.GDInput2UpObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput2UpObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput2UpObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput2UpObjects1[k] = gdjs.Chest5SceneCode.GDInput2UpObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput2UpObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input2Up"), gdjs.Chest5SceneCode.GDInput2UpObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput2UpObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput2UpObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput2UpObjects1[k] = gdjs.Chest5SceneCode.GDInput2UpObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput2UpObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 10);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input2Down"), gdjs.Chest5SceneCode.GDInput2DownObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput2DownObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput2DownObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput2DownObjects1[k] = gdjs.Chest5SceneCode.GDInput2DownObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput2DownObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).sub(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input2Down"), gdjs.Chest5SceneCode.GDInput2DownObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput2DownObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput2DownObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput2DownObjects1[k] = gdjs.Chest5SceneCode.GDInput2DownObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput2DownObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(1).setNumber(9);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input3Up"), gdjs.Chest5SceneCode.GDInput3UpObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput3UpObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput3UpObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput3UpObjects1[k] = gdjs.Chest5SceneCode.GDInput3UpObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput3UpObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input3Up"), gdjs.Chest5SceneCode.GDInput3UpObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput3UpObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput3UpObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput3UpObjects1[k] = gdjs.Chest5SceneCode.GDInput3UpObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput3UpObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 10);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input3Down"), gdjs.Chest5SceneCode.GDInput3DownObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput3DownObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput3DownObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput3DownObjects1[k] = gdjs.Chest5SceneCode.GDInput3DownObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput3DownObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).sub(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input3Down"), gdjs.Chest5SceneCode.GDInput3DownObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput3DownObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput3DownObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput3DownObjects1[k] = gdjs.Chest5SceneCode.GDInput3DownObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput3DownObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(2).setNumber(9);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input4Up"), gdjs.Chest5SceneCode.GDInput4UpObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput4UpObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput4UpObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput4UpObjects1[k] = gdjs.Chest5SceneCode.GDInput4UpObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput4UpObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).add(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input4Up"), gdjs.Chest5SceneCode.GDInput4UpObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput4UpObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput4UpObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput4UpObjects1[k] = gdjs.Chest5SceneCode.GDInput4UpObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput4UpObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 10);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input4Down"), gdjs.Chest5SceneCode.GDInput4DownObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput4DownObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput4DownObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput4DownObjects1[k] = gdjs.Chest5SceneCode.GDInput4DownObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput4DownObjects1.length = k;
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).sub(1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Input4Down"), gdjs.Chest5SceneCode.GDInput4DownObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDInput4DownObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDInput4DownObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDInput4DownObjects1[k] = gdjs.Chest5SceneCode.GDInput4DownObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDInput4DownObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 0);
}
}
if (isConditionTrue_0) {
{runtimeScene.getScene().getVariables().getFromIndex(3).setNumber(9);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Exit"), gdjs.Chest5SceneCode.GDExitObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDExitObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDExitObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDExitObjects1[k] = gdjs.Chest5SceneCode.GDExitObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDExitObjects1.length = k;
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Chapter2", false);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Open"), gdjs.Chest5SceneCode.GDOpenObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Chest5SceneCode.GDOpenObjects1.length;i<l;++i) {
    if ( gdjs.Chest5SceneCode.GDOpenObjects1[i].getBehavior("ButtonFSM").IsClicked(null) ) {
        isConditionTrue_0 = true;
        gdjs.Chest5SceneCode.GDOpenObjects1[k] = gdjs.Chest5SceneCode.GDOpenObjects1[i];
        ++k;
    }
}
gdjs.Chest5SceneCode.GDOpenObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() == 3);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber() == 9);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(2).getAsNumber() == 7);
}
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(3).getAsNumber() == 6);
}
}
}
}
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Chapter2", false);
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setBoolean(true);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Timer2"), gdjs.Chest5SceneCode.GDTimer2Objects1);
{for(var i = 0, len = gdjs.Chest5SceneCode.GDTimer2Objects1.length ;i < len;++i) {
    gdjs.Chest5SceneCode.GDTimer2Objects1[i].getBehavior("Text").setText(gdjs.evtTools.common.toString(Math.floor(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() / 60)) + ":" + gdjs.evtTools.string.strRepeat("0", 2 - gdjs.evtTools.string.strLen(gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber(), 60))))) + gdjs.evtTools.common.toString(Math.floor(gdjs.evtTools.common.mod(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber(), 60))));
}
}
{runtimeScene.getGame().getVariables().getFromIndex(1).sub(gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene));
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


};

gdjs.Chest5SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Chest5SceneCode.GDInput1Objects1.length = 0;
gdjs.Chest5SceneCode.GDInput1Objects2.length = 0;
gdjs.Chest5SceneCode.GDInput2Objects1.length = 0;
gdjs.Chest5SceneCode.GDInput2Objects2.length = 0;
gdjs.Chest5SceneCode.GDInput3Objects1.length = 0;
gdjs.Chest5SceneCode.GDInput3Objects2.length = 0;
gdjs.Chest5SceneCode.GDInput4Objects1.length = 0;
gdjs.Chest5SceneCode.GDInput4Objects2.length = 0;
gdjs.Chest5SceneCode.GDInput1UpObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput1UpObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput1DownObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput1DownObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput2UpObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput2UpObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput2DownObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput2DownObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput3UpObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput3UpObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput3DownObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput3DownObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput4UpObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput4UpObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput4DownObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput4DownObjects2.length = 0;
gdjs.Chest5SceneCode.GDExitObjects1.length = 0;
gdjs.Chest5SceneCode.GDExitObjects2.length = 0;
gdjs.Chest5SceneCode.GDOpenObjects1.length = 0;
gdjs.Chest5SceneCode.GDOpenObjects2.length = 0;
gdjs.Chest5SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Chest5SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Chest5SceneCode.GDPaperObjects1.length = 0;
gdjs.Chest5SceneCode.GDPaperObjects2.length = 0;
gdjs.Chest5SceneCode.GD_95951_9595_9595_9595CObjects1.length = 0;
gdjs.Chest5SceneCode.GD_95951_9595_9595_9595CObjects2.length = 0;
gdjs.Chest5SceneCode.GD_95952_9595_9595_9595IObjects1.length = 0;
gdjs.Chest5SceneCode.GD_95952_9595_9595_9595IObjects2.length = 0;
gdjs.Chest5SceneCode.GD_95953_9595_9595_9595GObjects1.length = 0;
gdjs.Chest5SceneCode.GD_95953_9595_9595_9595GObjects2.length = 0;
gdjs.Chest5SceneCode.GD_95954_9595_9595_9595FObjects1.length = 0;
gdjs.Chest5SceneCode.GD_95954_9595_9595_9595FObjects2.length = 0;
gdjs.Chest5SceneCode.GDTimer2Objects1.length = 0;
gdjs.Chest5SceneCode.GDTimer2Objects2.length = 0;

gdjs.Chest5SceneCode.eventsList0(runtimeScene);
gdjs.Chest5SceneCode.GDInput1Objects1.length = 0;
gdjs.Chest5SceneCode.GDInput1Objects2.length = 0;
gdjs.Chest5SceneCode.GDInput2Objects1.length = 0;
gdjs.Chest5SceneCode.GDInput2Objects2.length = 0;
gdjs.Chest5SceneCode.GDInput3Objects1.length = 0;
gdjs.Chest5SceneCode.GDInput3Objects2.length = 0;
gdjs.Chest5SceneCode.GDInput4Objects1.length = 0;
gdjs.Chest5SceneCode.GDInput4Objects2.length = 0;
gdjs.Chest5SceneCode.GDInput1UpObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput1UpObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput1DownObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput1DownObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput2UpObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput2UpObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput2DownObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput2DownObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput3UpObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput3UpObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput3DownObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput3DownObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput4UpObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput4UpObjects2.length = 0;
gdjs.Chest5SceneCode.GDInput4DownObjects1.length = 0;
gdjs.Chest5SceneCode.GDInput4DownObjects2.length = 0;
gdjs.Chest5SceneCode.GDExitObjects1.length = 0;
gdjs.Chest5SceneCode.GDExitObjects2.length = 0;
gdjs.Chest5SceneCode.GDOpenObjects1.length = 0;
gdjs.Chest5SceneCode.GDOpenObjects2.length = 0;
gdjs.Chest5SceneCode.GDBackgroundObjects1.length = 0;
gdjs.Chest5SceneCode.GDBackgroundObjects2.length = 0;
gdjs.Chest5SceneCode.GDPaperObjects1.length = 0;
gdjs.Chest5SceneCode.GDPaperObjects2.length = 0;
gdjs.Chest5SceneCode.GD_95951_9595_9595_9595CObjects1.length = 0;
gdjs.Chest5SceneCode.GD_95951_9595_9595_9595CObjects2.length = 0;
gdjs.Chest5SceneCode.GD_95952_9595_9595_9595IObjects1.length = 0;
gdjs.Chest5SceneCode.GD_95952_9595_9595_9595IObjects2.length = 0;
gdjs.Chest5SceneCode.GD_95953_9595_9595_9595GObjects1.length = 0;
gdjs.Chest5SceneCode.GD_95953_9595_9595_9595GObjects2.length = 0;
gdjs.Chest5SceneCode.GD_95954_9595_9595_9595FObjects1.length = 0;
gdjs.Chest5SceneCode.GD_95954_9595_9595_9595FObjects2.length = 0;
gdjs.Chest5SceneCode.GDTimer2Objects1.length = 0;
gdjs.Chest5SceneCode.GDTimer2Objects2.length = 0;


return;

}

gdjs['Chest5SceneCode'] = gdjs.Chest5SceneCode;
