gdjs.Game_32SceneCode = {};
gdjs.Game_32SceneCode.localVariables = [];
gdjs.Game_32SceneCode.idToCallbackMap = new Map();
gdjs.Game_32SceneCode.GDWallObjects1= [];
gdjs.Game_32SceneCode.GDWallObjects2= [];
gdjs.Game_32SceneCode.GDWallObjects3= [];
gdjs.Game_32SceneCode.GDPlayerObjects1= [];
gdjs.Game_32SceneCode.GDPlayerObjects2= [];
gdjs.Game_32SceneCode.GDPlayerObjects3= [];
gdjs.Game_32SceneCode.GDBoomerangObjects1= [];
gdjs.Game_32SceneCode.GDBoomerangObjects2= [];
gdjs.Game_32SceneCode.GDBoomerangObjects3= [];
gdjs.Game_32SceneCode.GDEnemyObjects1= [];
gdjs.Game_32SceneCode.GDEnemyObjects2= [];
gdjs.Game_32SceneCode.GDEnemyObjects3= [];
gdjs.Game_32SceneCode.GDScoreTextObjects1= [];
gdjs.Game_32SceneCode.GDScoreTextObjects2= [];
gdjs.Game_32SceneCode.GDScoreTextObjects3= [];


gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWallObjects2Objects = Hashtable.newFrom({"Wall": gdjs.Game_32SceneCode.GDWallObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWallObjects2Objects = Hashtable.newFrom({"Wall": gdjs.Game_32SceneCode.GDWallObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects2Objects = Hashtable.newFrom({"Boomerang": gdjs.Game_32SceneCode.GDBoomerangObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWallObjects2Objects = Hashtable.newFrom({"Wall": gdjs.Game_32SceneCode.GDWallObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWallObjects2Objects = Hashtable.newFrom({"Wall": gdjs.Game_32SceneCode.GDWallObjects2});
gdjs.Game_32SceneCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wall"), gdjs.Game_32SceneCode.GDWallObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects2Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWallObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDPlayerObjects2 */
/* Reuse gdjs.Game_32SceneCode.GDWallObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDPlayerObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDPlayerObjects2[i].separateFromObjectsList(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWallObjects2Objects, false);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boomerang"), gdjs.Game_32SceneCode.GDBoomerangObjects2);
gdjs.copyArray(runtimeScene.getObjects("Wall"), gdjs.Game_32SceneCode.GDWallObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects2Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWallObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDBoomerangObjects2 */
/* Reuse gdjs.Game_32SceneCode.GDWallObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoomerangObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoomerangObjects2[i].separateFromObjectsList(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDWallObjects2Objects, false);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoomerangObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoomerangObjects2[i].addForceTowardPosition(2 * (gdjs.Game_32SceneCode.GDBoomerangObjects2[i].getCenterXInScene()) - (( gdjs.Game_32SceneCode.GDWallObjects2.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDWallObjects2[0].getCenterXInScene()), 2 * (gdjs.Game_32SceneCode.GDBoomerangObjects2[i].getCenterYInScene()) - (( gdjs.Game_32SceneCode.GDWallObjects2.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDWallObjects2[0].getCenterYInScene()), 500, 0);
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sfx_bump.ogg", false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Boomerang"), gdjs.Game_32SceneCode.GDBoomerangObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoomerangObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoomerangObjects1[i].rotate(400 * gdjs.evtTools.runtimeScene.getElapsedTimeInSeconds(runtimeScene), runtimeScene);
}
}
}

}


};gdjs.Game_32SceneCode.mapOfEmptyGDBoomerangObjects = Hashtable.newFrom({"Boomerang": []});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects1Objects = Hashtable.newFrom({"Boomerang": gdjs.Game_32SceneCode.GDBoomerangObjects1});
gdjs.Game_32SceneCode.eventsList1 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonPressed(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.getSceneInstancesCount(runtimeScene, gdjs.Game_32SceneCode.mapOfEmptyGDBoomerangObjects) == 0;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = runtimeScene.getOnceTriggers().triggerOnce(9592988);
}
}
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);
gdjs.Game_32SceneCode.GDBoomerangObjects1.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects1Objects, (( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getCenterXInScene()), (( gdjs.Game_32SceneCode.GDPlayerObjects1.length === 0 ) ? 0 :gdjs.Game_32SceneCode.GDPlayerObjects1[0].getCenterYInScene()), "");
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoomerangObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoomerangObjects1[i].addForceTowardPosition(gdjs.evtTools.input.getCursorX(runtimeScene, "", 0), gdjs.evtTools.input.getCursorY(runtimeScene, "", 0), 500, 1);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoomerangObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoomerangObjects1[i].resetTimer("ReturnTimer");
}
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sfx_throw.ogg", false, 100, 1);
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects2Objects = Hashtable.newFrom({"Boomerang": gdjs.Game_32SceneCode.GDBoomerangObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects1Objects = Hashtable.newFrom({"Boomerang": gdjs.Game_32SceneCode.GDBoomerangObjects1});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects1});
gdjs.Game_32SceneCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Boomerang"), gdjs.Game_32SceneCode.GDBoomerangObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDBoomerangObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDBoomerangObjects2[i].getTimerElapsedTimeInSecondsOrNaN("ReturnTimer") > 1.2 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDBoomerangObjects2[k] = gdjs.Game_32SceneCode.GDBoomerangObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDBoomerangObjects2.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDBoomerangObjects2 */
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoomerangObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoomerangObjects2[i].addForceTowardObject((gdjs.Game_32SceneCode.GDPlayerObjects2.length !== 0 ? gdjs.Game_32SceneCode.GDPlayerObjects2[0] : null), 650, 0);
}
}
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoomerangObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoomerangObjects2[i].setColor("255;0;0");
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boomerang"), gdjs.Game_32SceneCode.GDBoomerangObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects2Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDBoomerangObjects2.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDBoomerangObjects2[i].getTimerElapsedTimeInSecondsOrNaN("ReturnTimer") > 1.2 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDBoomerangObjects2[k] = gdjs.Game_32SceneCode.GDBoomerangObjects2[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDBoomerangObjects2.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space");
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDBoomerangObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoomerangObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoomerangObjects2[i].deleteFromScene(runtimeScene);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boomerang"), gdjs.Game_32SceneCode.GDBoomerangObjects1);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects1Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects1Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.Game_32SceneCode.GDBoomerangObjects1.length;i<l;++i) {
    if ( gdjs.Game_32SceneCode.GDBoomerangObjects1[i].getTimerElapsedTimeInSecondsOrNaN("ReturnTimer") > 1.2 ) {
        isConditionTrue_0 = true;
        gdjs.Game_32SceneCode.GDBoomerangObjects1[k] = gdjs.Game_32SceneCode.GDBoomerangObjects1[i];
        ++k;
    }
}
gdjs.Game_32SceneCode.GDBoomerangObjects1.length = k;
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = !(gdjs.evtTools.input.isKeyPressed(runtimeScene, "Space"));
}
}
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDBoomerangObjects1 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDBoomerangObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDBoomerangObjects1[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).sub(1);
}
}

}


};gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Game_32SceneCode.GDEnemyObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects2Objects = Hashtable.newFrom({"Boomerang": gdjs.Game_32SceneCode.GDBoomerangObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Game_32SceneCode.GDEnemyObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDEnemyObjects2Objects = Hashtable.newFrom({"Enemy": gdjs.Game_32SceneCode.GDEnemyObjects2});
gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects2Objects = Hashtable.newFrom({"Player": gdjs.Game_32SceneCode.GDPlayerObjects2});
gdjs.Game_32SceneCode.eventsList3 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "SpawnTimer");
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.getTimerElapsedTimeInSecondsOrNaN(runtimeScene, "SpawnTimer") > 2;
if (isConditionTrue_0) {
gdjs.Game_32SceneCode.GDEnemyObjects2.length = 0;

{gdjs.evtTools.object.createObjectOnScene(runtimeScene, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDEnemyObjects2Objects, gdjs.randomInRange(150, 1130), 120, "");
}
{gdjs.evtTools.runtimeScene.resetTimer(runtimeScene, "SpawnTimer");
}
}

}


{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Game_32SceneCode.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDEnemyObjects2[i].addForceTowardObject((gdjs.Game_32SceneCode.GDPlayerObjects2.length !== 0 ? gdjs.Game_32SceneCode.GDPlayerObjects2[0] : null), 150, 0);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Boomerang"), gdjs.Game_32SceneCode.GDBoomerangObjects2);
gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Game_32SceneCode.GDEnemyObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDBoomerangObjects2Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDEnemyObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDEnemyObjects2[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(1).add(10);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "Hit 1.aac", false, 100, 1);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Enemy"), gdjs.Game_32SceneCode.GDEnemyObjects2);
gdjs.copyArray(runtimeScene.getObjects("Player"), gdjs.Game_32SceneCode.GDPlayerObjects2);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.object.hitBoxesCollisionTest(gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDEnemyObjects2Objects, gdjs.Game_32SceneCode.mapOfGDgdjs_9546Game_959532SceneCode_9546GDPlayerObjects2Objects, false, runtimeScene, false);
if (isConditionTrue_0) {
/* Reuse gdjs.Game_32SceneCode.GDEnemyObjects2 */
{for(var i = 0, len = gdjs.Game_32SceneCode.GDEnemyObjects2.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDEnemyObjects2[i].deleteFromScene(runtimeScene);
}
}
{runtimeScene.getScene().getVariables().getFromIndex(0).sub(1);
}
{gdjs.evtTools.sound.playSound(runtimeScene, "sfx_hurt.ogg", false, 100, 1);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Game Scene", false);
}
}

}


};gdjs.Game_32SceneCode.eventsList4 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
{
gdjs.copyArray(runtimeScene.getObjects("ScoreText"), gdjs.Game_32SceneCode.GDScoreTextObjects1);
{for(var i = 0, len = gdjs.Game_32SceneCode.GDScoreTextObjects1.length ;i < len;++i) {
    gdjs.Game_32SceneCode.GDScoreTextObjects1[i].setString("Score: " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(1).getAsNumber()) + " | HP: " + gdjs.evtTools.common.toString(runtimeScene.getScene().getVariables().getFromIndex(0).getAsNumber()));
}
}
}

}


};gdjs.Game_32SceneCode.eventsList5 = function(runtimeScene) {

{


gdjs.Game_32SceneCode.eventsList0(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList1(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList2(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList3(runtimeScene);
}


{


gdjs.Game_32SceneCode.eventsList4(runtimeScene);
}


};

gdjs.Game_32SceneCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.Game_32SceneCode.GDWallObjects1.length = 0;
gdjs.Game_32SceneCode.GDWallObjects2.length = 0;
gdjs.Game_32SceneCode.GDWallObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDBoomerangObjects1.length = 0;
gdjs.Game_32SceneCode.GDBoomerangObjects2.length = 0;
gdjs.Game_32SceneCode.GDBoomerangObjects3.length = 0;
gdjs.Game_32SceneCode.GDEnemyObjects1.length = 0;
gdjs.Game_32SceneCode.GDEnemyObjects2.length = 0;
gdjs.Game_32SceneCode.GDEnemyObjects3.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects3.length = 0;

gdjs.Game_32SceneCode.eventsList5(runtimeScene);
gdjs.Game_32SceneCode.GDWallObjects1.length = 0;
gdjs.Game_32SceneCode.GDWallObjects2.length = 0;
gdjs.Game_32SceneCode.GDWallObjects3.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects1.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects2.length = 0;
gdjs.Game_32SceneCode.GDPlayerObjects3.length = 0;
gdjs.Game_32SceneCode.GDBoomerangObjects1.length = 0;
gdjs.Game_32SceneCode.GDBoomerangObjects2.length = 0;
gdjs.Game_32SceneCode.GDBoomerangObjects3.length = 0;
gdjs.Game_32SceneCode.GDEnemyObjects1.length = 0;
gdjs.Game_32SceneCode.GDEnemyObjects2.length = 0;
gdjs.Game_32SceneCode.GDEnemyObjects3.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects1.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects2.length = 0;
gdjs.Game_32SceneCode.GDScoreTextObjects3.length = 0;


return;

}

gdjs['Game_32SceneCode'] = gdjs.Game_32SceneCode;
