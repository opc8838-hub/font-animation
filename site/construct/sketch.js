/*!
 * This file is part of Space Type Generator.
 * 
 * Copyright (c) Kiel Mutschelknaus
 * 
 * This work is licensed under the Creative Commons Attribution-NonCommercial-ShareAlike 4.0 International License.
 * To view a copy of this license, visit http://creativecommons.org/licenses/by-nc-sa/4.0/ or send a letter to
 * Creative Commons, PO Box 1866, Mountain View, CA 94042, USA.
 */

var pgT = [];
var pEntry = [];
var heightRatio = [];
var sHarry = [];

var pImg = [];
var tFont = [];

var pGradV, pGradH, pGradCH;

var pgTextSize = 100;
var bkgdColor, foreColor;

var keyText;
var keyArray = [];

var xNudge = [];
var wordCount = [];
var stripH = 60;
var wWindow;
var wPad;

var fullHeight = 0;

var colorA = [];

var widgetOn = true;

var inverter = false;
var typeToggle = 1;
var explicitMediaPlacement = false;

function preload(){
  // tFont[0] = loadFont('assets/NotoSansSC-Regular.ttf');
  tFont[0] = loadFont('assets/NotoSansSC-Regular.ttf');
  tFont[1] = loadFont('assets/NotoSansSC-Regular.ttf');
  tFont[2] = loadFont('assets/NotoSansSC-Regular.ttf');

  for(var i = 0; i<11; i++){
    pImg[i] = loadImage(({0:"crash_resources/images/1.gif",1:"images/6flowers.gif",2:"images/1cruise.gif",4:"images/4moon.gif",7:"images/13waves.gif"})[i] || "construct/resources/gifs/" + i + ".gif");
  }
  // pImg[0] = loadImage("crash_resources/images/1.gif");
  // pImg[1] = loadImage("images/6flowers.gif");
  // pImg[2] = loadImage("images/1cruise.gif");
  // pImg[3] = loadImage("construct/resources/gifs/3.gif");
  // pImg[4] = loadImage("images/4moon.gif");
  // pImg[5] = loadImage("construct/resources/gifs/5.gif");
  // pImg[6] = loadImage("construct/resources/gifs/6.gif");
  // pImg[7] = loadImage("images/13waves.gif");
  // pImg[8] = loadImage("construct/resources/gifs/8.gif");
  // pImg[9] = loadImage("construct/resources/gifs/9.gif");
  // pImg[10] = loadImage("construct/resources/gifs/10.gif");
}

function setup(){
  stgConfigurePerformance();
  stgMountCanvas(createCanvas(stgCanvasAreaWidth(), stgCanvasAreaHeight()));
  frameRate(30);

  wPad = 40;
  wWindow = width - map(wPad, 0, 100, 0, width);
  typeToggle = int(random(1,2));

  bkgdColor = color('#000000');
  foreColor = color('#ffffff');
  colorA[0] = color('#25d964');
  colorA[1] = color('#f24f13');
  colorA[2] = color('#f2b90f');
  colorA[3] = color('#0f5cbf');
  colorA[4] = bkgdColor;

  pGradientH();
  pGradientV();
  pGradientCH();

  setText();
}

function draw(){
  background(bkgdColor);

  stgDrawMediaLayer({ layer: "behind", width: width, height: height, phase: (frameCount % 90) / 90 });

  push();
    translate(width/2, height/2 - fullHeight/2);
    italicWave0();
  pop();

  stgDrawMediaLayer({ layer: "front", width: width, height: height, phase: (frameCount % 90) / 90 });
}

function windowResized(){
  resizeCanvas(stgCanvasAreaWidth(), stgCanvasAreaHeight());
  wWindow = width - map(wPad, 0, 100, 0, width);

  setText();
}

function setPGsize(value){
  pgTextSize = Math.max(24, Math.min(200, Number(value) || 100));
  setText();
}

function sinEngine(aCount, aLength, bCount,bLength, Speed, slopeN) {
  var sinus = sin((frameCount*Speed + aCount*aLength + bCount*bLength));
  var sign = (sinus >= 0 ? 1: -1);
  var sinerSquare = sign * (1-pow(1-abs(sinus),slopeN));
  return sinerSquare;
}

function aSet(ticker, influ){          // takes a 0 - 1 and returns an eased 0 - 1
  var capTicker = ticker%1;
  var targetPoint = pow(capTicker,influ)/(pow(capTicker,influ) + pow(1-capTicker,influ));
  return targetPoint;
}

function aSet2(ticker, influ){  /// takes a 0 - 1 and returns an eased 0 - 1 then 1 to 0
  var nowTicker = ticker;

  var targetPoint = 0;
  if(nowTicker<=0.5){
    var thisTicker = map(nowTicker, 0, 0.5, 0, 1);
    targetPoint = pow(thisTicker,influ)/(pow(thisTicker,influ) + pow(1-thisTicker,influ));
  } else if(nowTicker<=1){
    var thisTicker = map(nowTicker, 0.5, 1, 1, 0);
    targetPoint = pow(thisTicker,influ)/(pow(thisTicker,influ) + pow(1-thisTicker,influ));
  }

  return targetPoint;
}
