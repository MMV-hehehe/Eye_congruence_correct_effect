/******************************************* 
 * Matveeva_Kokorin_Exp_Semantic_Peri *
 *******************************************/


// store info about the experiment session:
let expName = 'Matveeva_Kokorin_exp_semantic_peri';  // from the Builder filename that created this script
let expInfo = {
    'participant': `${util.pad(Number.parseFloat(util.randint(0, 999999)).toFixed(0), 6)}`,
};
let PILOTING = util.getUrlParameters().has('__pilotToken');

// Start code blocks for 'Before Experiment'
// ---- run without Pavlovia: use local copies of two files that Builder points at pavlovia.org ----
(function () {
  if (/pavlovia\.org$/.test(window.location.hostname)) { return; }
  const localCopies = {
    'https://pavlovia.org/assets/default/default.png': 'default.png',
    'https://cdnjs.cloudflare.com/ajax/libs/seedrandom/3.0.1/seedrandom.min.js': 'vendor/seedrandom.min.js'
  };
  const proto = core.ServerManager.prototype;
  const original = proto.prepareResources;
  proto.prepareResources = function (resources, ...rest) {
    const fixed = (resources || []).map((r) =>
      (r && localCopies[r.path]) ? Object.assign({}, r, { path: localCopies[r.path] }) : r);
    return original.call(this, fixed, ...rest);
  };
})();
// init psychoJS:
const psychoJS = new PsychoJS({
  debug: true
});

// open window:
psychoJS.openWindow({
  fullscr: true,
  color: new util.Color([0,0,0]),
  units: 'height',
  waitBlanking: true,
  backgroundImage: '',
  backgroundFit: 'none',
});
// schedule the experiment:
psychoJS.schedule(psychoJS.gui.DlgFromDict({
  dictionary: expInfo,
  title: expName
}));

const flowScheduler = new Scheduler(psychoJS);
const dialogCancelScheduler = new Scheduler(psychoJS);
psychoJS.scheduleCondition(function() { return (psychoJS.gui.dialogComponent.button === 'OK'); },flowScheduler, dialogCancelScheduler);

// flowScheduler gets run if the participants presses OK
flowScheduler.add(updateInfo); // add timeStamp
flowScheduler.add(experimentInit);
flowScheduler.add(beginRoutineBegin());
flowScheduler.add(beginRoutineEachFrame());
flowScheduler.add(beginRoutineEnd());
flowScheduler.add(train_instrRoutineBegin());
flowScheduler.add(train_instrRoutineEachFrame());
flowScheduler.add(train_instrRoutineEnd());
const calibration_trialsLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(calibration_trialsLoopBegin(calibration_trialsLoopScheduler));
flowScheduler.add(calibration_trialsLoopScheduler);
flowScheduler.add(calibration_trialsLoopEnd);


flowScheduler.add(validation_train_trialRoutineBegin());
flowScheduler.add(validation_train_trialRoutineEachFrame());
flowScheduler.add(validation_train_trialRoutineEnd());
const val_loopLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(val_loopLoopBegin(val_loopLoopScheduler));
flowScheduler.add(val_loopLoopScheduler);
flowScheduler.add(val_loopLoopEnd);


flowScheduler.add(train_instr_mainRoutineBegin());
flowScheduler.add(train_instr_mainRoutineEachFrame());
flowScheduler.add(train_instr_mainRoutineEnd());
flowScheduler.add(train_mainRoutineBegin());
flowScheduler.add(train_mainRoutineEachFrame());
flowScheduler.add(train_mainRoutineEnd());
const trials_train_testLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_train_testLoopBegin(trials_train_testLoopScheduler));
flowScheduler.add(trials_train_testLoopScheduler);
flowScheduler.add(trials_train_testLoopEnd);


flowScheduler.add(instr_mainRoutineBegin());
flowScheduler.add(instr_mainRoutineEachFrame());
flowScheduler.add(instr_mainRoutineEnd());
const trials_in_main_taskLoopScheduler = new Scheduler(psychoJS);
flowScheduler.add(trials_in_main_taskLoopBegin(trials_in_main_taskLoopScheduler));
flowScheduler.add(trials_in_main_taskLoopScheduler);
flowScheduler.add(trials_in_main_taskLoopEnd);









flowScheduler.add(endRoutineBegin());
flowScheduler.add(endRoutineEachFrame());
flowScheduler.add(endRoutineEnd());
flowScheduler.add(quitPsychoJS, 'Thank you for your patience.', true);

// quit if user presses Cancel in dialog box:
dialogCancelScheduler.add(quitPsychoJS, 'Thank you for your patience.', false);

psychoJS.start({
  expName: expName,
  expInfo: expInfo,
  resources: [
    // resources:
    {'name': 'calibration_trials.xlsx', 'path': 'calibration_trials.xlsx'},
    {'name': 'validation_trials.xlsx', 'path': 'validation_trials.xlsx'},
    {'name': 'test_questions.xlsx', 'path': 'test_questions.xlsx'},
    {'name': 'main_text_quest.xlsx', 'path': 'main_text_quest.xlsx'},
    {'name': 'main_incongruence_incorrect1.jpg', 'path': 'main_incongruence_incorrect1.jpg'},
    {'name': 'main_incongruence_incorrect2.jpg', 'path': 'main_incongruence_incorrect2.jpg'},
    {'name': 'main_incongruence_incorrect3.jpg', 'path': 'main_incongruence_incorrect3.jpg'},
    {'name': 'main_incongruence_incorrect4.jpg', 'path': 'main_incongruence_incorrect4.jpg'},
    {'name': 'main_congruence_incorrect1.jpg', 'path': 'main_congruence_incorrect1.jpg'},
    {'name': 'main_congruence_incorrect2.jpg', 'path': 'main_congruence_incorrect2.jpg'},
    {'name': 'main_congruence_incorrect3.jpg', 'path': 'main_congruence_incorrect3.jpg'},
    {'name': 'main_congruence_incorrect4.jpg', 'path': 'main_congruence_incorrect4.jpg'},
    {'name': 'main_incongruence_correct1.jpg', 'path': 'main_incongruence_correct1.jpg'},
    {'name': 'main_incongruence_correct2.jpg', 'path': 'main_incongruence_correct2.jpg'},
    {'name': 'main_incongruence_correct3.jpg', 'path': 'main_incongruence_correct3.jpg'},
    {'name': 'main_incongruence_correct4.jpg', 'path': 'main_incongruence_correct4.jpg'},
    {'name': 'main_congruence_correct4.jpg', 'path': 'main_congruence_correct4.jpg'},
    {'name': 'main_congruence_correct2.jpg', 'path': 'main_congruence_correct2.jpg'},
    {'name': 'main_congruence_correct3.jpg', 'path': 'main_congruence_correct3.jpg'},
    {'name': 'main_congruence_correct1.jpg', 'path': 'main_congruence_correct1.jpg'},
    {'name': 'train_forest.jpg', 'path': 'train_forest.jpg'},
    {'name': 'default.png', 'path': 'https://pavlovia.org/assets/default/default.png'},
  ]
});

psychoJS.experimentLogger.setLevel(core.Logger.ServerLevel.INFO);


var currentLoop;
var frameDur;
async function updateInfo() {
  currentLoop = psychoJS.experiment;  // right now there are no loops
  expInfo['date'] = util.MonotonicClock.getDateStr();  // add a simple timestamp
  expInfo['expName'] = expName;
  expInfo['psychopyVersion'] = '2026.2.5';
  expInfo['OS'] = window.navigator.platform;


  // store frame rate of monitor if we can measure it successfully
  expInfo['frameRate'] = psychoJS.window.getActualFrameRate();
  if (typeof expInfo['frameRate'] !== 'undefined')
    frameDur = 1.0 / Math.round(expInfo['frameRate']);
  else
    frameDur = 1.0 / 60.0; // couldn't get a reliable measure so guess

  // add info from the URL:
  util.addInfoFromUrl(expInfo);
  

  
  psychoJS.experiment.dataFileName = (("." + "/") + ((((("data/" + expInfo["participant"]) + "_") + expName) + "_") + expInfo["date"]));
  psychoJS.experiment.field_separator = '\t';


  return Scheduler.Event.NEXT;
}


var beginClock;
var text_instuction;
var key_resp_instr_finish;
var train_instrClock;
var text_instr;
var key_resp_train_instr;
var train_calibration_trialClock;
var calibration_square;
var mouse3;
var validation_train_trialClock;
var validation_traintext;
var validation_train_key_resp_2;
var validation_trialClock;
var val_dot;
var train_instr_mainClock;
var text_train_inst_main;
var key_resp;
var train_mainClock;
var text_ttrrr;
var image_train;
var key_resp_train_main;
var train_testClock;
var text_test_question;
var key_resp_test_quest;
var instr_mainClock;
var text_instr_main;
var key_resp_instr_main;
var preinstrClock;
var text_preinstr;
var key_resp_preinstr;
var main_calibrationClock;
var text_3;
var readingClock;
var text_main;
var key_resp_main_stop;
var image_main;
var testClock;
var text_questions_mainpart;
var key_resp_questions_main;
var test2Clock;
var text_questions_mainpart_2;
var key_resp_questions_main_2;
var test3Clock;
var text_questions_mainpart_3;
var key_resp_questions_main_3;
var test4Clock;
var text_questions_mainpart_4;
var key_resp_questions_main_4;
var test5Clock;
var text_questions_mainpart_5;
var key_resp_questions_main_5;
var endClock;
var text_final;
var key_resp_final;
var globalClock;
var routineTimer;
async function experimentInit() {
  // Initialize components for Routine "begin"
  beginClock = new util.Clock();
  // Download the webgazer library and re-download seedrandom.js (since webgazer
  // overrides it with a version that conflicts with PsychoJS)
  psychoJS.serverManager.prepareResources([
    { name: 'webgazer.js', path: 'js/webgazer-2.0.1.tp.js' },
    { name: 'seedrandom.js', path: 'https://cdnjs.cloudflare.com/ajax/libs/seedrandom/3.0.1/seedrandom.min.js' }
  ]);
  // Initialize x and y arrays; we use these to calculate running averages of 
  // current gaze position; the longer the window, the slower, but more fluent
  // the updates
  let averagingWindow = 10;
  window.xGazes = new Array(averagingWindow ).fill(0);
  window.yGazes = new Array(averagingWindow ).fill(0);
  // Timestamp for last time eyes exited validation box
  window.eyesExitedTimestamp= (new Date).getTime();
  // No. of ms to keep webcam thumbnail visible after eyes returned into validation box
  window.eyesReturnedDelay = 3
  // ---- gaze recording helpers (do not change) ----
  // gazeStart() begins collecting gaze points, gazeStop('column') saves them
  // into the data file as a JSON list of {x, y, t}: x, y in pixels of the browser
  // window, t in ms since gazeStart().
  window.gazeRecording = false;
  window.gazeBuffer = [];
  window.gazeT0 = 0;
  window.gazeStart = function () {
    window.gazeBuffer = [];
    window.gazeT0 = performance.now();
    window.gazeRecording = true;
  };
  window.gazeStop = function (columnName) {
    window.gazeRecording = false;
    psychoJS.experiment.addData(columnName || 'gaze_data', JSON.stringify(window.gazeBuffer));
    window.gazeBuffer = [];
  };
  
  text_instuction = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_instuction',
    text: 'В этом эксперименте Вам предстоит прочитать несколько коротких отрывков текста и ответить на вопросы по ним. После появления отрывка текста на экране Вам будет дано 1,5 минуты, чтобы ознакомиться с ним. \n\nВнимательно прочитайте текст, когда закончите, нажмите пробел, чтобы перейти к этапу тестирования. На нем Вам необходимо будет ответить на пять вопросов по тексту. Если Вы не помните ответа на вопрос или время закончилось до того, как Вы дочитали отрывок, отмечайте наиболее вероятным вариантом. Эксперимент будет состоять из 16 проб, в каждой из которых будет отрывок текста и вопросы к нему.\n\nВо время эксперимента будет происходить фиксация направления взгляда, пожалуйста, постарайтесь не двигаться во время проб (движения головой, касания руками лица, покачивание ног, зевание). \n\nЭксперимент займет приблизительно 20 минут. Вы можете прекратить участие в любой момент без объяснения и любых негативных последствий. \n\nПеред началом основного эксперимента мы проведем одну тренировочную пробу.\n\nЕсли готовы продоолжить нажмите пробел\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: -1.0 
  });
  
  key_resp_instr_finish = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "train_instr"
  train_instrClock = new util.Clock();
  text_instr = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_instr',
    text: 'Сейчас мы проведем калибровку во время и после которой старайтесь не двигать головой, ногами, не касаться руками лица\n\nПостарайтесь зафиксировать положение головы, чтобы она вмещалась в квадрат, пока он не загорится зеленым. На следующем этапе эксперимента камера пропадет, если она появилась, значит вам нужно поправить положение головы. \nВ разных частях экрана будет появляться белый квадрат, вам необходимо кликать по нему мышью\n\nЕсли готовы начать, нажмите пробел',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_train_instr = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "train_calibration_trial"
  train_calibration_trialClock = new util.Clock();
  calibration_square = new visual.Rect ({
    win: psychoJS.window, name: 'calibration_square', 
    width: [0.02, 0.02][0], height: [0.02, 0.02][1],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 1.0, 
    lineColor: new util.Color('white'), 
    fillColor: new util.Color('white'), 
    colorSpace: 'rgb', 
    opacity: undefined, 
    depth: 0, 
    interpolate: true, 
  });
  
  mouse3 = new core.Mouse({
    win: psychoJS.window,
  });
  mouse3.mouseClock = new util.Clock();
  // Initialize components for Routine "validation_train_trial"
  validation_train_trialClock = new util.Clock();
  validation_traintext = new visual.TextStim({
    win: psychoJS.window,
    name: 'validation_traintext',
    text: 'На экране будут появляться девять точек. \nВам необходимо будет просто смотреть на центр каждой из них, пока она не пропадет.\nНа этом этапе не нужно будет никуда нажимать, старайтесь не двигать головой.\n\nЧтобы начать, нажмите пробел\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  validation_train_key_resp_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "validation_trial"
  validation_trialClock = new util.Clock();
  val_dot = new visual.Polygon({
    win: psychoJS.window, name: 'val_dot', 
    edges: 100, size:[0.03, 0.03],
    ori: 0.0, 
    pos: [0, 0], 
    draggable: false, 
    anchor: 'center', 
    lineWidth: 0.0, 
    lineColor: new util.Color((1.0000, 1.0000, 1.0000)), 
    fillColor: new util.Color((1.0000, 1.0000, 1.0000)), 
    colorSpace: 'rgb', 
    opacity: 1.0, 
    depth: 0, 
    interpolate: true, 
  });
  
  // Initialize components for Routine "train_instr_main"
  train_instr_mainClock = new util.Clock();
  text_train_inst_main = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_train_inst_main',
    text: 'Сейчас мы проведем одну тренировочную пробу\n\nВам будет дано 1,5 минуты, чтобы ознакомиться с отрывком текста. \nВнимательно прочитайте текст, когда закончите, нажмите пробел, чтобы перейти к этапу тестирования. На нем необходимо будет ответить на пять вопросов по тексту, нажав на клавиатуре выбранную цифру ответа.\n\nПожалуйста, постарайтесь не двигаться во время чтения текста (движения головой, касания руками лица, покачивание ног, зевание)\n\nПосле тренировки до начала основного эксперимента у вас будет возможность поменять положение тела и задать вопросы экспериментатору\n\nЕсли готовы продоолжить нажмите пробел\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "train_main"
  train_mainClock = new util.Clock();
  text_ttrrr = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_ttrrr',
    text: 'В Мещёрском крае нет никаких особенных красот и богатств, кроме лесов, лугов и прозрачного воздуха. Но все же край этот обладает большой притягательной силой. Он очень скромен — так же, как картины Левитана. Но в нем, как и в этих картинах, заключена вся прелесть и все незаметное на первый взгляд разнообразие русской природы.\nЧто можно увидеть в Мещёрском крае? Цветущие или скошенные луга, сосновые боры, поемные и лесные озера, заросшие черной кугой, стога, пахнущие сухим и теплым сеном. Сено в стогах держит тепло всю зиму.\nМне приходилось ночевать в стогах в октябре, когда трава на рассвете покрывается инеем, как солью. Я вырывал в сене глубокую нору, залезал в нее и всю ночь спал в стогу, будто в запертой комнате. А над лугами шел холодный дождь и ветер налетал косыми ударами.\n',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  image_train = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image_train', units : undefined, 
    image : 'train_forest.jpg', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.628, (- 0.244)], 
    draggable: false,
    size : [0.256, 0.256],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -1.0 
  });
  key_resp_train_main = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "train_test"
  train_testClock = new util.Clock();
  text_test_question = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_test_question',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_test_quest = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "instr_main"
  instr_mainClock = new util.Clock();
  text_instr_main = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_instr_main',
    text: 'Вы приступаете к основному этапу эксперимента\n\nСейчас у вас есть возможность задать вопросы по эксперименту\n\nПосле этого мы проведем калибровку, в которой вам необходимо будет следить глазами за точкой на экране. После калибровки во время чтения отрывков текста старайтесь не двигать головой. \n\nВам будет дано 1,5 минуты, чтобы ознакомиться с отрывком текста. \nВнимательно прочитайте текст, когда закончите, нажмите пробел, чтобы перейти к этапу тестирования.\nПосле чтения отрывка текста вам необходимо будет ответить на вопросы по нему, выбрав на клавиатуре нужную цифру ответа.\nВсего будет 16 проб.\n\nЕсли готовы начать основной этап - нажмите пробел',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_instr_main = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "preinstr"
  preinstrClock = new util.Clock();
  text_preinstr = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_preinstr',
    text: 'Если необходимо, можете коротко отдохнуть, однако старайтесь не менять положение головы',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_preinstr = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "main_calibration"
  main_calibrationClock = new util.Clock();
  text_3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_3',
    text: 'здесь будет калибровка для основной части',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  // Initialize components for Routine "reading"
  readingClock = new util.Clock();
  text_main = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_main',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.03,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_main_stop = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  image_main = new visual.ImageStim({
    win : psychoJS.window,
    name : 'image_main', units : undefined, 
    image : 'default.png', mask : undefined,
    anchor : 'center',
    ori : 0.0, 
    pos : [0.628, (- 0.244)], 
    draggable: false,
    size : [0.256, 0.256],
    color : new util.Color([1,1,1]), opacity : undefined,
    flipHoriz : false, flipVert : false,
    texRes : 128.0, interpolate : true, depth : -2.0 
  });
  // Initialize components for Routine "test"
  testClock = new util.Clock();
  text_questions_mainpart = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_questions_mainpart',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_questions_main = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "test2"
  test2Clock = new util.Clock();
  text_questions_mainpart_2 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_questions_mainpart_2',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_questions_main_2 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "test3"
  test3Clock = new util.Clock();
  text_questions_mainpart_3 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_questions_mainpart_3',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_questions_main_3 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "test4"
  test4Clock = new util.Clock();
  text_questions_mainpart_4 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_questions_mainpart_4',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_questions_main_4 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "test5"
  test5Clock = new util.Clock();
  text_questions_mainpart_5 = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_questions_mainpart_5',
    text: '',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_questions_main_5 = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Initialize components for Routine "end"
  endClock = new util.Clock();
  text_final = new visual.TextStim({
    win: psychoJS.window,
    name: 'text_final',
    text: 'Благодарим за прохождение!\n\nДля завершения нажмите на пробел',
    font: 'Arial',
    units: undefined, 
    pos: [0, 0], draggable: false, height: 0.05,  wrapWidth: undefined, ori: 0.0,
    languageStyle: 'LTR',
    color: new util.Color('white'),  opacity: undefined,
    depth: 0.0 
  });
  
  key_resp_final = new core.Keyboard({psychoJS: psychoJS, clock: new util.Clock(), waitForStart: true});
  
  // Create some handy timers
  globalClock = new util.Clock();  // to track the time since experiment started
  routineTimer = new util.CountdownTimer();  // to track time remaining of each (non-slip) routine
  
  return Scheduler.Event.NEXT;
}


var t;
var frameN;
var continueRoutine;
var routineForceEnded;
var beginMaxDurationReached;
var _key_resp_instr_finish_allKeys;
var beginMaxDuration;
var beginComponents;
function beginRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'begin' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    beginClock.reset();
    routineTimer.reset();
    beginMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_instr_finish.keys = undefined;
    key_resp_instr_finish.rt = undefined;
    _key_resp_instr_finish_allKeys = [];
    psychoJS.experiment.addData('begin.started', globalClock.getTime());
    beginMaxDuration = null
    // keep track of which components have finished
    beginComponents = [];
    beginComponents.push(text_instuction);
    beginComponents.push(key_resp_instr_finish);
    
    beginComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function beginRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'begin' ---
    // get current time
    t = beginClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // Wait for webgazer to be available, but don't override keypress
    if (!window.hasOwnProperty('webgazer')) {
        continueRoutine = true;
    }
    
    // *text_instuction* updates
    if (t >= 0.0 && text_instuction.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_instuction.tStart = t;  // (not accounting for frame time here)
      text_instuction.frameNStart = frameN;  // exact frame index
      
      text_instuction.setAutoDraw(true);
    }
    
    
    // if text_instuction is active this frame...
    if (text_instuction.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_instr_finish* updates
    if (t >= 0.0 && key_resp_instr_finish.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_instr_finish.tStart = t;  // (not accounting for frame time here)
      key_resp_instr_finish.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_instr_finish.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_instr_finish.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_instr_finish.clearEvents(); });
    }
    
    // if key_resp_instr_finish is active this frame...
    if (key_resp_instr_finish.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_instr_finish.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_instr_finish_allKeys = _key_resp_instr_finish_allKeys.concat(theseKeys);
      if (_key_resp_instr_finish_allKeys.length > 0) {
        key_resp_instr_finish.keys = _key_resp_instr_finish_allKeys[_key_resp_instr_finish_allKeys.length - 1].name;  // just the last key pressed
        key_resp_instr_finish.rt = _key_resp_instr_finish_allKeys[_key_resp_instr_finish_allKeys.length - 1].rt;
        key_resp_instr_finish.duration = _key_resp_instr_finish_allKeys[_key_resp_instr_finish_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    beginComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function beginRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'begin' ---
    beginComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('begin.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_instr_finish.corr, level);
    }
    psychoJS.experiment.addData('key_resp_instr_finish.keys', key_resp_instr_finish.keys);
    if (typeof key_resp_instr_finish.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_instr_finish.rt', key_resp_instr_finish.rt);
        psychoJS.experiment.addData('key_resp_instr_finish.duration', key_resp_instr_finish.duration);
        routineTimer.reset();
        }
    
    key_resp_instr_finish.stop();
    // the Routine "begin" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var train_instrMaxDurationReached;
var _key_resp_train_instr_allKeys;
var train_instrMaxDuration;
var train_instrComponents;
function train_instrRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'train_instr' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    train_instrClock.reset();
    routineTimer.reset();
    train_instrMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_train_instr.keys = undefined;
    key_resp_train_instr.rt = undefined;
    _key_resp_train_instr_allKeys = [];
    // Show webcam thumbnail and face feedback box, but not face overlay and gaze dot
    window.webgazer.params.showVideoPreview = true;
    window.webgazer.params.showFaceFeedbackBox = true;
    window.webgazer.params.showFaceOverlay = false;
    window.webgazer.params.showGazeDot = false
    // Start eye tracking
    window.webgazer
        // Called on each eye tracking update
        .setGazeListener(function(data, clock) {
          if (data !== null) {
            // Remove first element from gazes array, add current gaze at the end
            window.xGazes.shift();
            window.xGazes.push(data.x);
            window.yGazes.shift();
            window.yGazes.push(data.y);
            // keep the point if a trial is recording
            if (window.gazeRecording) {
              window.gazeBuffer.push({x: Math.round(data.x), y: Math.round(data.y), t: Math.round(performance.now() - window.gazeT0)});
            }
           }
        })
        .begin();
        //.showPredictionPoints(true); 
    
    psychoJS.experiment.addData('train_instr.started', globalClock.getTime());
    train_instrMaxDuration = null
    // keep track of which components have finished
    train_instrComponents = [];
    train_instrComponents.push(text_instr);
    train_instrComponents.push(key_resp_train_instr);
    
    train_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function train_instrRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'train_instr' ---
    // get current time
    t = train_instrClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_instr* updates
    if (t >= 0.0 && text_instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_instr.tStart = t;  // (not accounting for frame time here)
      text_instr.frameNStart = frameN;  // exact frame index
      
      text_instr.setAutoDraw(true);
    }
    
    
    // if text_instr is active this frame...
    if (text_instr.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp_train_instr* updates
    if (t >= 0.0 && key_resp_train_instr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_train_instr.tStart = t;  // (not accounting for frame time here)
      key_resp_train_instr.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_train_instr.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_train_instr.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_train_instr.clearEvents(); });
    }
    
    // if key_resp_train_instr is active this frame...
    if (key_resp_train_instr.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp_train_instr.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_train_instr_allKeys = _key_resp_train_instr_allKeys.concat(theseKeys);
      if (_key_resp_train_instr_allKeys.length > 0) {
        key_resp_train_instr.keys = _key_resp_train_instr_allKeys[_key_resp_train_instr_allKeys.length - 1].name;  // just the last key pressed
        key_resp_train_instr.rt = _key_resp_train_instr_allKeys[_key_resp_train_instr_allKeys.length - 1].rt;
        key_resp_train_instr.duration = _key_resp_train_instr_allKeys[_key_resp_train_instr_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // Finish routine once everything is ready
    if (!window.webgazer.isReady() ||
        document.getElementById('webgazerFaceFeedbackBox') === null ||
        document.getElementById('webgazerVideoFeed') === null) {
        continueRoutine = true;
    }
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    train_instrComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function train_instrRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'train_instr' ---
    train_instrComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('train_instr.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp_train_instr.corr, level);
    }
    psychoJS.experiment.addData('key_resp_train_instr.keys', key_resp_train_instr.keys);
    if (typeof key_resp_train_instr.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp_train_instr.rt', key_resp_train_instr.rt);
        psychoJS.experiment.addData('key_resp_train_instr.duration', key_resp_train_instr.duration);
        routineTimer.reset();
        }
    
    key_resp_train_instr.stop();
    // the Routine "train_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var calibration_trials;
function calibration_trialsLoopBegin(calibration_trialsLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    calibration_trials = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'calibration_trials.xlsx',
      seed: undefined, name: 'calibration_trials'
    });
    psychoJS.experiment.addLoop(calibration_trials); // add the loop to the experiment
    currentLoop = calibration_trials;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    calibration_trials.forEach(function() {
      snapshot = calibration_trials.getSnapshot();
    
      calibration_trialsLoopScheduler.add(importConditions(snapshot));
      calibration_trialsLoopScheduler.add(train_calibration_trialRoutineBegin(snapshot));
      calibration_trialsLoopScheduler.add(train_calibration_trialRoutineEachFrame());
      calibration_trialsLoopScheduler.add(train_calibration_trialRoutineEnd(snapshot));
      calibration_trialsLoopScheduler.add(calibration_trialsLoopEndIteration(calibration_trialsLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function calibration_trialsLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(calibration_trials);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function calibration_trialsLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var val_loop;
function val_loopLoopBegin(val_loopLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    val_loop = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'validation_trials.xlsx',
      seed: undefined, name: 'val_loop'
    });
    psychoJS.experiment.addLoop(val_loop); // add the loop to the experiment
    currentLoop = val_loop;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    val_loop.forEach(function() {
      snapshot = val_loop.getSnapshot();
    
      val_loopLoopScheduler.add(importConditions(snapshot));
      val_loopLoopScheduler.add(validation_trialRoutineBegin(snapshot));
      val_loopLoopScheduler.add(validation_trialRoutineEachFrame());
      val_loopLoopScheduler.add(validation_trialRoutineEnd(snapshot));
      val_loopLoopScheduler.add(val_loopLoopEndIteration(val_loopLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function val_loopLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(val_loop);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function val_loopLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_train_test;
function trials_train_testLoopBegin(trials_train_testLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_train_test = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.SEQUENTIAL,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'test_questions.xlsx',
      seed: undefined, name: 'trials_train_test'
    });
    psychoJS.experiment.addLoop(trials_train_test); // add the loop to the experiment
    currentLoop = trials_train_test;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    trials_train_test.forEach(function() {
      snapshot = trials_train_test.getSnapshot();
    
      trials_train_testLoopScheduler.add(importConditions(snapshot));
      trials_train_testLoopScheduler.add(train_testRoutineBegin(snapshot));
      trials_train_testLoopScheduler.add(train_testRoutineEachFrame());
      trials_train_testLoopScheduler.add(train_testRoutineEnd(snapshot));
      trials_train_testLoopScheduler.add(trials_train_testLoopEndIteration(trials_train_testLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_train_testLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_train_test);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_train_testLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var trials_in_main_task;
function trials_in_main_taskLoopBegin(trials_in_main_taskLoopScheduler, snapshot) {
  return async function() {
    TrialHandler.fromSnapshot(snapshot); // update internal variables (.thisN etc) of the loop
    
    // set up handler to look after randomisation of conditions etc
    trials_in_main_task = new TrialHandler({
      psychoJS: psychoJS,
      nReps: 1, method: TrialHandler.Method.RANDOM,
      extraInfo: expInfo, originPath: undefined,
      trialList: 'main_text_quest.xlsx',
      seed: undefined, name: 'trials_in_main_task'
    });
    psychoJS.experiment.addLoop(trials_in_main_task); // add the loop to the experiment
    currentLoop = trials_in_main_task;  // we're now the current loop
    
    // Schedule all the trials in the trialList:
    trials_in_main_task.forEach(function() {
      snapshot = trials_in_main_task.getSnapshot();
    
      trials_in_main_taskLoopScheduler.add(importConditions(snapshot));
      trials_in_main_taskLoopScheduler.add(preinstrRoutineBegin(snapshot));
      trials_in_main_taskLoopScheduler.add(preinstrRoutineEachFrame());
      trials_in_main_taskLoopScheduler.add(preinstrRoutineEnd(snapshot));
      trials_in_main_taskLoopScheduler.add(main_calibrationRoutineBegin(snapshot));
      trials_in_main_taskLoopScheduler.add(main_calibrationRoutineEachFrame());
      trials_in_main_taskLoopScheduler.add(main_calibrationRoutineEnd(snapshot));
      trials_in_main_taskLoopScheduler.add(readingRoutineBegin(snapshot));
      trials_in_main_taskLoopScheduler.add(readingRoutineEachFrame());
      trials_in_main_taskLoopScheduler.add(readingRoutineEnd(snapshot));
      trials_in_main_taskLoopScheduler.add(testRoutineBegin(snapshot));
      trials_in_main_taskLoopScheduler.add(testRoutineEachFrame());
      trials_in_main_taskLoopScheduler.add(testRoutineEnd(snapshot));
      trials_in_main_taskLoopScheduler.add(test2RoutineBegin(snapshot));
      trials_in_main_taskLoopScheduler.add(test2RoutineEachFrame());
      trials_in_main_taskLoopScheduler.add(test2RoutineEnd(snapshot));
      trials_in_main_taskLoopScheduler.add(test3RoutineBegin(snapshot));
      trials_in_main_taskLoopScheduler.add(test3RoutineEachFrame());
      trials_in_main_taskLoopScheduler.add(test3RoutineEnd(snapshot));
      trials_in_main_taskLoopScheduler.add(test4RoutineBegin(snapshot));
      trials_in_main_taskLoopScheduler.add(test4RoutineEachFrame());
      trials_in_main_taskLoopScheduler.add(test4RoutineEnd(snapshot));
      trials_in_main_taskLoopScheduler.add(test5RoutineBegin(snapshot));
      trials_in_main_taskLoopScheduler.add(test5RoutineEachFrame());
      trials_in_main_taskLoopScheduler.add(test5RoutineEnd(snapshot));
      trials_in_main_taskLoopScheduler.add(trials_in_main_taskLoopEndIteration(trials_in_main_taskLoopScheduler, snapshot));
    });
    
    return Scheduler.Event.NEXT;
  }
}


async function trials_in_main_taskLoopEnd() {
  // terminate loop
  psychoJS.experiment.removeLoop(trials_in_main_task);
  // update the current loop from the ExperimentHandler
  if (psychoJS.experiment._unfinishedLoops.length>0)
    currentLoop = psychoJS.experiment._unfinishedLoops.at(-1);
  else
    currentLoop = psychoJS.experiment;  // so we use addData from the experiment
  return Scheduler.Event.NEXT;
}


function trials_in_main_taskLoopEndIteration(scheduler, snapshot) {
  // ------Prepare for next entry------
  return async function () {
    if (typeof snapshot !== 'undefined') {
      // ------Check if user ended loop early------
      if (snapshot.finished) {
        // Check for and save orphaned data
        if (psychoJS.experiment.isEntryEmpty()) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        scheduler.stop();
      } else {
        psychoJS.experiment.nextEntry(snapshot);
      }
    return Scheduler.Event.NEXT;
    }
  };
}


var train_calibration_trialMaxDurationReached;
var gotValidClick;
var train_calibration_trialMaxDuration;
var train_calibration_trialComponents;
function train_calibration_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'train_calibration_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    train_calibration_trialClock.reset();
    routineTimer.reset();
    train_calibration_trialMaxDurationReached = false;
    // update component parameters for each repeat
    // setup some python lists for storing info about the mouse3
    // current position of the mouse:
    mouse3.x = [];
    mouse3.y = [];
    mouse3.leftButton = [];
    mouse3.midButton = [];
    mouse3.rightButton = [];
    mouse3.time = [];
    mouse3.clicked_name = [];
    gotValidClick = false; // until a click is received
    // Position calibration_square using width and height of window
    var canvas = psychoJS.window.size;
    var scaling = [
      canvas[0] <= canvas[1]? 1: canvas[0] / canvas[1],
      canvas[1] <= canvas[0]? 1: canvas[1] / canvas[0]
    ];
    var newPos = [
        calibration_x * scaling[0],
        calibration_y * scaling[1]
    ];
    console.log(newPos);
    calibration_square.setPos(newPos);
    psychoJS.experiment.addData('train_calibration_trial.started', globalClock.getTime());
    train_calibration_trialMaxDuration = null
    // keep track of which components have finished
    train_calibration_trialComponents = [];
    train_calibration_trialComponents.push(calibration_square);
    train_calibration_trialComponents.push(mouse3);
    
    train_calibration_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var prevButtonState;
var _mouseButtons;
var _mouseXYs;
function train_calibration_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'train_calibration_trial' ---
    // get current time
    t = train_calibration_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *calibration_square* updates
    if (t >= 0.0 && calibration_square.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      calibration_square.tStart = t;  // (not accounting for frame time here)
      calibration_square.frameNStart = frameN;  // exact frame index
      
      calibration_square.setAutoDraw(true);
    }
    
    
    // if calibration_square is active this frame...
    if (calibration_square.status === PsychoJS.Status.STARTED) {
    }
    
    // *mouse3* updates
    if (t >= 0.0 && mouse3.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      mouse3.tStart = t;  // (not accounting for frame time here)
      mouse3.frameNStart = frameN;  // exact frame index
      
      mouse3.status = PsychoJS.Status.STARTED;
      mouse3.mouseClock.reset();
      prevButtonState = mouse3.getPressed();  // if button is down already this ISN'T a new click
    }
    
    // if mouse3 is active this frame...
    if (mouse3.status === PsychoJS.Status.STARTED) {
      _mouseButtons = mouse3.getPressed();
      if (!_mouseButtons.every( (e,i,) => (e == prevButtonState[i]) )) { // button state changed?
        prevButtonState = _mouseButtons;
        if (_mouseButtons.reduce( (e, acc) => (e+acc) ) > 0) { // state changed to a new click
          // check if the mouse was inside our 'clickable' objects
          gotValidClick = false;
          mouse3.clickableObjects = eval(calibration_square)
          ;// make sure the mouse's clickable objects are an array
          if (!Array.isArray(mouse3.clickableObjects)) {
              mouse3.clickableObjects = [mouse3.clickableObjects];
          }
          // iterate through clickable objects and check each
          for (const obj of mouse3.clickableObjects) {
              if (obj.contains(mouse3)) {
                  gotValidClick = true;
                  mouse3.clicked_name.push(obj.name);
              }
          }
          if (!gotValidClick) {
              mouse3.clicked_name.push(null);
          }
          _mouseXYs = mouse3.getPos();
          mouse3.x.push(_mouseXYs[0]);
          mouse3.y.push(_mouseXYs[1]);
          mouse3.leftButton.push(_mouseButtons[0]);
          mouse3.midButton.push(_mouseButtons[1]);
          mouse3.rightButton.push(_mouseButtons[2]);
          mouse3.time.push(mouse3.mouseClock.getTime());
        }
      }
    }
    // Hide webcam thumbnail if eyes are in validation box
    if (webgazer.checkEyesInValidationBox() === true) {
      // If last time that eyes were outside of validation box was longer than 
      // window.eyesReturnedDelay ago, hide thumbnail
      if (
        document.getElementById('webgazerFaceFeedbackBox').style.display != 'none' &&
        (new Date).getTime() > window.eyesExitedTimestamp + window.eyesReturnedDelay
      ) {   
        document.getElementById('webgazerFaceFeedbackBox').style.display = 'none';
        document.getElementById('webgazerVideoFeed').style.display = 'none';
      }
    } else {
        // Eyes outside of validation box; show thumbnail
        window.eyesExitedTimestamp = (new Date).getTime();
        document.getElementById('webgazerFaceFeedbackBox').style.display = 'block';
        document.getElementById('webgazerVideoFeed').style.display = 'block';
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    train_calibration_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function train_calibration_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'train_calibration_trial' ---
    train_calibration_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('train_calibration_trial.stopped', globalClock.getTime());
    // store data for psychoJS.experiment (ExperimentHandler)
    psychoJS.experiment.addData('mouse3.x', mouse3.x);
    psychoJS.experiment.addData('mouse3.y', mouse3.y);
    psychoJS.experiment.addData('mouse3.leftButton', mouse3.leftButton);
    psychoJS.experiment.addData('mouse3.midButton', mouse3.midButton);
    psychoJS.experiment.addData('mouse3.rightButton', mouse3.rightButton);
    psychoJS.experiment.addData('mouse3.time', mouse3.time);
    psychoJS.experiment.addData('mouse3.clicked_name', mouse3.clicked_name);
    
    // the Routine "train_calibration_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var validation_train_trialMaxDurationReached;
var _validation_train_key_resp_2_allKeys;
var validation_train_trialMaxDuration;
var validation_train_trialComponents;
function validation_train_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'validation_train_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    validation_train_trialClock.reset();
    routineTimer.reset();
    validation_train_trialMaxDurationReached = false;
    // update component parameters for each repeat
    validation_train_key_resp_2.keys = undefined;
    validation_train_key_resp_2.rt = undefined;
    _validation_train_key_resp_2_allKeys = [];
    psychoJS.experiment.addData('validation_train_trial.started', globalClock.getTime());
    validation_train_trialMaxDuration = null
    // keep track of which components have finished
    validation_train_trialComponents = [];
    validation_train_trialComponents.push(validation_traintext);
    validation_train_trialComponents.push(validation_train_key_resp_2);
    
    validation_train_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function validation_train_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'validation_train_trial' ---
    // get current time
    t = validation_train_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *validation_traintext* updates
    if (t >= 0.0 && validation_traintext.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      validation_traintext.tStart = t;  // (not accounting for frame time here)
      validation_traintext.frameNStart = frameN;  // exact frame index
      
      validation_traintext.setAutoDraw(true);
    }
    
    
    // if validation_traintext is active this frame...
    if (validation_traintext.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *validation_train_key_resp_2* updates
    if (t >= 0.0 && validation_train_key_resp_2.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      validation_train_key_resp_2.tStart = t;  // (not accounting for frame time here)
      validation_train_key_resp_2.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { validation_train_key_resp_2.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { validation_train_key_resp_2.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { validation_train_key_resp_2.clearEvents(); });
    }
    
    // if validation_train_key_resp_2 is active this frame...
    if (validation_train_key_resp_2.status === PsychoJS.Status.STARTED) {
      let theseKeys = validation_train_key_resp_2.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _validation_train_key_resp_2_allKeys = _validation_train_key_resp_2_allKeys.concat(theseKeys);
      if (_validation_train_key_resp_2_allKeys.length > 0) {
        validation_train_key_resp_2.keys = _validation_train_key_resp_2_allKeys[_validation_train_key_resp_2_allKeys.length - 1].name;  // just the last key pressed
        validation_train_key_resp_2.rt = _validation_train_key_resp_2_allKeys[_validation_train_key_resp_2_allKeys.length - 1].rt;
        validation_train_key_resp_2.duration = _validation_train_key_resp_2_allKeys[_validation_train_key_resp_2_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    validation_train_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function validation_train_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'validation_train_trial' ---
    validation_train_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('validation_train_trial.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(validation_train_key_resp_2.corr, level);
    }
    psychoJS.experiment.addData('validation_train_key_resp_2.keys', validation_train_key_resp_2.keys);
    if (typeof validation_train_key_resp_2.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('validation_train_key_resp_2.rt', validation_train_key_resp_2.rt);
        psychoJS.experiment.addData('validation_train_key_resp_2.duration', validation_train_key_resp_2.duration);
        routineTimer.reset();
        }
    
    validation_train_key_resp_2.stop();
    // the Routine "validation_train_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var validation_trialMaxDurationReached;
var validation_trialMaxDuration;
var validation_trialComponents;
function validation_trialRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'validation_trial' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    validation_trialClock.reset();
    routineTimer.reset();
    validation_trialMaxDurationReached = false;
    // update component parameters for each repeat
    // place the dot: val_x, val_y are fractions of the window (same scheme as the calibration points)
    var canvas = psychoJS.window.size;
    var scaling = [
      canvas[0] <= canvas[1] ? 1 : canvas[0] / canvas[1],
      canvas[1] <= canvas[0] ? 1 : canvas[1] / canvas[0]
    ];
    val_dot.setPos([val_x * scaling[0], val_y * scaling[1]]);
    // remember where the dot is on the screen (px of the browser window) and the screen/window sizes
    psychoJS.experiment.addData('val_target_px_x', Math.round(window.innerWidth / 2 + val_x * window.innerWidth));
    psychoJS.experiment.addData('val_target_px_y', Math.round(window.innerHeight / 2 - val_y * window.innerHeight));
    psychoJS.experiment.addData('win_inner_w', window.innerWidth);
    psychoJS.experiment.addData('win_inner_h', window.innerHeight);
    psychoJS.experiment.addData('screen_w', window.screen.width);
    psychoJS.experiment.addData('screen_h', window.screen.height);
    psychoJS.experiment.addData('pixel_ratio', window.devicePixelRatio);
    psychoJS.experiment.addData('user_agent', navigator.userAgent);
    gazeStart();
    psychoJS.experiment.addData('validation_trial.started', globalClock.getTime());
    validation_trialMaxDuration = 2.5
    // keep track of which components have finished
    validation_trialComponents = [];
    validation_trialComponents.push(val_dot);
    
    validation_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function validation_trialRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'validation_trial' ---
    // get current time
    t = validation_trialClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    // is it time to end the Routine? (based on local clock)
    if (t > validation_trialMaxDuration) {
        validation_trialMaxDurationReached = true
        continueRoutine = false
    }
    
    // *val_dot* updates
    if (t >= 0.0 && val_dot.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      val_dot.tStart = t;  // (not accounting for frame time here)
      val_dot.frameNStart = frameN;  // exact frame index
      
      val_dot.setAutoDraw(true);
    }
    
    
    // if val_dot is active this frame...
    if (val_dot.status === PsychoJS.Status.STARTED) {
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    validation_trialComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function validation_trialRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'validation_trial' ---
    validation_trialComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('validation_trial.stopped', globalClock.getTime());
    // save the gaze points of this dot into the column val_gaze
    gazeStop('val_gaze');
    // the Routine "validation_trial" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var train_instr_mainMaxDurationReached;
var _key_resp_allKeys;
var train_instr_mainMaxDuration;
var train_instr_mainComponents;
function train_instr_mainRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'train_instr_main' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    train_instr_mainClock.reset();
    routineTimer.reset();
    train_instr_mainMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp.keys = undefined;
    key_resp.rt = undefined;
    _key_resp_allKeys = [];
    psychoJS.experiment.addData('train_instr_main.started', globalClock.getTime());
    train_instr_mainMaxDuration = null
    // keep track of which components have finished
    train_instr_mainComponents = [];
    train_instr_mainComponents.push(text_train_inst_main);
    train_instr_mainComponents.push(key_resp);
    
    train_instr_mainComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


function train_instr_mainRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'train_instr_main' ---
    // get current time
    t = train_instr_mainClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_train_inst_main* updates
    if (t >= 0.0 && text_train_inst_main.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_train_inst_main.tStart = t;  // (not accounting for frame time here)
      text_train_inst_main.frameNStart = frameN;  // exact frame index
      
      text_train_inst_main.setAutoDraw(true);
    }
    
    
    // if text_train_inst_main is active this frame...
    if (text_train_inst_main.status === PsychoJS.Status.STARTED) {
    }
    
    
    // *key_resp* updates
    if (t >= 0.0 && key_resp.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp.tStart = t;  // (not accounting for frame time here)
      key_resp.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp.clearEvents(); });
    }
    
    // if key_resp is active this frame...
    if (key_resp.status === PsychoJS.Status.STARTED) {
      let theseKeys = key_resp.getKeys({
        keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
        waitRelease: false
      });
      _key_resp_allKeys = _key_resp_allKeys.concat(theseKeys);
      if (_key_resp_allKeys.length > 0) {
        key_resp.keys = _key_resp_allKeys[_key_resp_allKeys.length - 1].name;  // just the last key pressed
        key_resp.rt = _key_resp_allKeys[_key_resp_allKeys.length - 1].rt;
        key_resp.duration = _key_resp_allKeys[_key_resp_allKeys.length - 1].duration;
        // a response ends the routine
        continueRoutine = false;
      }
    }
    
    // check for quit (typically the Esc key)
    if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
      return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
    }
    
    // check if the Routine should terminate
    if (!continueRoutine) {  // a component has requested a forced-end of Routine
      routineForceEnded = true;
      return Scheduler.Event.NEXT;
    }
    
    continueRoutine = false;  // reverts to True if at least one component still running
    train_instr_mainComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
        continueRoutine = true;
      }
    });
    
    // refresh the screen if continuing
    if (continueRoutine) {
      return Scheduler.Event.FLIP_REPEAT;
    } else {
      return Scheduler.Event.NEXT;
    }
  };
}


function train_instr_mainRoutineEnd(snapshot) {
  return async function () {
    //--- Ending Routine 'train_instr_main' ---
    train_instr_mainComponents.forEach( function(thisComponent) {
      if (typeof thisComponent.setAutoDraw === 'function') {
        thisComponent.setAutoDraw(false);
      }
    });
    psychoJS.experiment.addData('train_instr_main.stopped', globalClock.getTime());
    // update the trial handler
    if (currentLoop instanceof MultiStairHandler) {
      currentLoop.addResponse(key_resp.corr, level);
    }
    psychoJS.experiment.addData('key_resp.keys', key_resp.keys);
    if (typeof key_resp.keys !== 'undefined') {  // we had a response
        psychoJS.experiment.addData('key_resp.rt', key_resp.rt);
        psychoJS.experiment.addData('key_resp.duration', key_resp.duration);
        routineTimer.reset();
        }
    
    key_resp.stop();
    // the Routine "train_instr_main" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset();
    
    // Routines running outside a loop should always advance the datafile row
    if (currentLoop === psychoJS.experiment) {
      psychoJS.experiment.nextEntry(snapshot);
    }
    return Scheduler.Event.NEXT;
  }
}


var train_mainMaxDurationReached;
var _key_resp_train_main_allKeys;
var train_mainMaxDuration;
var train_mainComponents;
function train_mainRoutineBegin(snapshot) {
  return async function () {
    TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
    
    //--- Prepare to start Routine 'train_main' ---
    t = 0;
    frameN = -1;
    continueRoutine = true; // until we're told otherwise
    // keep track of whether this Routine was forcibly ended
    routineForceEnded = false;
    train_mainClock.reset(routineTimer.getTime());
    routineTimer.add(90.000000);
    train_mainMaxDurationReached = false;
    // update component parameters for each repeat
    key_resp_train_main.keys = undefined;
    key_resp_train_main.rt = undefined;
    _key_resp_train_main_allKeys = [];
    // start recording gaze for this trial
    gazeStart();
    psychoJS.experiment.addData('train_main.started', globalClock.getTime());
    train_mainMaxDuration = null
    // keep track of which components have finished
    train_mainComponents = [];
    train_mainComponents.push(text_ttrrr);
    train_mainComponents.push(image_train);
    train_mainComponents.push(key_resp_train_main);
    
    train_mainComponents.forEach( function(thisComponent) {
      if ('status' in thisComponent)
        thisComponent.status = PsychoJS.Status.NOT_STARTED;
       });
    return Scheduler.Event.NEXT;
  }
}


var frameRemains;
function train_mainRoutineEachFrame() {
  return async function () {
    //--- Loop for each frame of Routine 'train_main' ---
    // get current time
    t = train_mainClock.getTime();
    frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
    // update/draw components on each frame
    
    // *text_ttrrr* updates
    if (t >= 0.0 && text_ttrrr.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      text_ttrrr.tStart = t;  // (not accounting for frame time here)
      text_ttrrr.frameNStart = frameN;  // exact frame index
      
      text_ttrrr.setAutoDraw(true);
    }
    
    
    // if text_ttrrr is active this frame...
    if (text_ttrrr.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 0.0 + 90.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (text_ttrrr.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      text_ttrrr.tStop = t;  // not accounting for scr refresh
      text_ttrrr.frameNStop = frameN;  // exact frame index
      // update status
      text_ttrrr.status = PsychoJS.Status.FINISHED;
      text_ttrrr.setAutoDraw(false);
    }
    
    
    // *image_train* updates
    if (t >= 7.0 && image_train.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      image_train.tStart = t;  // (not accounting for frame time here)
      image_train.frameNStart = frameN;  // exact frame index
      
      image_train.setAutoDraw(true);
    }
    
    
    // if image_train is active this frame...
    if (image_train.status === PsychoJS.Status.STARTED) {
    }
    
    frameRemains = 7.0 + 83.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (image_train.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      image_train.tStop = t;  // not accounting for scr refresh
      image_train.frameNStop = frameN;  // exact frame index
      // update status
      image_train.status = PsychoJS.Status.FINISHED;
      image_train.setAutoDraw(false);
    }
    
    
    // *key_resp_train_main* updates
    if (t >= 5.0 && key_resp_train_main.status === PsychoJS.Status.NOT_STARTED) {
      // keep track of start time/frame for later
      key_resp_train_main.tStart = t;  // (not accounting for frame time here)
      key_resp_train_main.frameNStart = frameN;  // exact frame index
      
      // keyboard checking is just starting
      psychoJS.window.callOnFlip(function() { key_resp_train_main.clock.reset(); });  // t=0 on next screen flip
      psychoJS.window.callOnFlip(function() { key_resp_train_main.start(); }); // start on screen flip
      psychoJS.window.callOnFlip(function() { key_resp_train_main.clearEvents(); });
    }
    frameRemains = 5.0 + 85.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
    if (key_resp_train_main.status === PsychoJS.Status.STARTED && t >= frameRemains) {
      // keep track of stop time/frame for later
      key_resp_train_main.tStop = t;  // not accounting for scr refresh
      key_resp_train_main.frameNStop = frameN;  // exact frame index
      // update status
      key_resp_train_main.status = PsychoJS.Status.FINISHED;
      frameRemains = 5.0 + 85.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (key_resp_train_main.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        key_resp_train_main.tStop = t;  // not accounting for scr refresh
        key_resp_train_main.frameNStop = frameN;  // exact frame index
        // update status
        key_resp_train_main.status = PsychoJS.Status.FINISHED;
        key_resp_train_main.status = PsychoJS.Status.FINISHED;
          }
        
      }
      
      // if key_resp_train_main is active this frame...
      if (key_resp_train_main.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_resp_train_main.getKeys({
          keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
          waitRelease: false
        });
        _key_resp_train_main_allKeys = _key_resp_train_main_allKeys.concat(theseKeys);
        if (_key_resp_train_main_allKeys.length > 0) {
          key_resp_train_main.keys = _key_resp_train_main_allKeys[_key_resp_train_main_allKeys.length - 1].name;  // just the last key pressed
          key_resp_train_main.rt = _key_resp_train_main_allKeys[_key_resp_train_main_allKeys.length - 1].rt;
          key_resp_train_main.duration = _key_resp_train_main_allKeys[_key_resp_train_main_allKeys.length - 1].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      train_mainComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function train_mainRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'train_main' ---
      train_mainComponents.forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('train_main.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_resp_train_main.corr, level);
      }
      psychoJS.experiment.addData('key_resp_train_main.keys', key_resp_train_main.keys);
      if (typeof key_resp_train_main.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_resp_train_main.rt', key_resp_train_main.rt);
          psychoJS.experiment.addData('key_resp_train_main.duration', key_resp_train_main.duration);
          routineTimer.reset();
          }
      
      key_resp_train_main.stop();
      // save the gaze points of this trial into the column gaze_data
      gazeStop('gaze_data');
      if (routineForceEnded) {
          routineTimer.reset();} else if (train_mainMaxDurationReached) {
          train_mainClock.add(train_mainMaxDuration);
      } else {
          train_mainClock.add(90.000000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var train_testMaxDurationReached;
var _key_resp_test_quest_allKeys;
var train_testMaxDuration;
var train_testComponents;
function train_testRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'train_test' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      train_testClock.reset();
      routineTimer.reset();
      train_testMaxDurationReached = false;
      // update component parameters for each repeat
      text_test_question.setText(question_test_testt);
      key_resp_test_quest.keys = undefined;
      key_resp_test_quest.rt = undefined;
      _key_resp_test_quest_allKeys = [];
      psychoJS.experiment.addData('train_test.started', globalClock.getTime());
      train_testMaxDuration = null
      // keep track of which components have finished
      train_testComponents = [];
      train_testComponents.push(text_test_question);
      train_testComponents.push(key_resp_test_quest);
      
      train_testComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  
function train_testRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'train_test' ---
      // get current time
      t = train_testClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *text_test_question* updates
      if (t >= 0.3 && text_test_question.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        text_test_question.tStart = t;  // (not accounting for frame time here)
        text_test_question.frameNStart = frameN;  // exact frame index
        
        text_test_question.setAutoDraw(true);
      }
      
      
      // if text_test_question is active this frame...
      if (text_test_question.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *key_resp_test_quest* updates
      if (t >= 0.3 && key_resp_test_quest.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_resp_test_quest.tStart = t;  // (not accounting for frame time here)
        key_resp_test_quest.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_resp_test_quest.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_resp_test_quest.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_resp_test_quest.clearEvents(); });
      }
      
      // if key_resp_test_quest is active this frame...
      if (key_resp_test_quest.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_resp_test_quest.getKeys({
          keyList: typeof ['1','2','3','4'] === 'string' ? [['1','2','3','4']] : ['1','2','3','4'], 
          waitRelease: false
        });
        _key_resp_test_quest_allKeys = _key_resp_test_quest_allKeys.concat(theseKeys);
        if (_key_resp_test_quest_allKeys.length > 0) {
          key_resp_test_quest.keys = _key_resp_test_quest_allKeys[_key_resp_test_quest_allKeys.length - 1].name;  // just the last key pressed
          key_resp_test_quest.rt = _key_resp_test_quest_allKeys[_key_resp_test_quest_allKeys.length - 1].rt;
          key_resp_test_quest.duration = _key_resp_test_quest_allKeys[_key_resp_test_quest_allKeys.length - 1].duration;
          // was this correct?
          if (key_resp_test_quest.keys == corr) {
              key_resp_test_quest.corr = 1;
          } else {
              key_resp_test_quest.corr = 0;
          }
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      train_testComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function train_testRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'train_test' ---
      train_testComponents.forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('train_test.stopped', globalClock.getTime());
      // was no response the correct answer?!
      if (key_resp_test_quest.keys === undefined) {
        if (['None','none',undefined].includes(corr)) {
           key_resp_test_quest.corr = 1;  // correct non-response
        } else {
           key_resp_test_quest.corr = 0;  // failed to respond (incorrectly)
        }
      }
      // store data for current loop
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_resp_test_quest.corr, level);
      }
      psychoJS.experiment.addData('key_resp_test_quest.keys', key_resp_test_quest.keys);
      psychoJS.experiment.addData('key_resp_test_quest.corr', key_resp_test_quest.corr);
      if (typeof key_resp_test_quest.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_resp_test_quest.rt', key_resp_test_quest.rt);
          psychoJS.experiment.addData('key_resp_test_quest.duration', key_resp_test_quest.duration);
          routineTimer.reset();
          }
      
      key_resp_test_quest.stop();
      // the Routine "train_test" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var instr_mainMaxDurationReached;
var _key_resp_instr_main_allKeys;
var instr_mainMaxDuration;
var instr_mainComponents;
function instr_mainRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'instr_main' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      instr_mainClock.reset();
      routineTimer.reset();
      instr_mainMaxDurationReached = false;
      // update component parameters for each repeat
      key_resp_instr_main.keys = undefined;
      key_resp_instr_main.rt = undefined;
      _key_resp_instr_main_allKeys = [];
      psychoJS.experiment.addData('instr_main.started', globalClock.getTime());
      instr_mainMaxDuration = null
      // keep track of which components have finished
      instr_mainComponents = [];
      instr_mainComponents.push(text_instr_main);
      instr_mainComponents.push(key_resp_instr_main);
      
      instr_mainComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  
function instr_mainRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'instr_main' ---
      // get current time
      t = instr_mainClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *text_instr_main* updates
      if (t >= 0.0 && text_instr_main.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        text_instr_main.tStart = t;  // (not accounting for frame time here)
        text_instr_main.frameNStart = frameN;  // exact frame index
        
        text_instr_main.setAutoDraw(true);
      }
      
      
      // if text_instr_main is active this frame...
      if (text_instr_main.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *key_resp_instr_main* updates
      if (t >= 0.0 && key_resp_instr_main.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_resp_instr_main.tStart = t;  // (not accounting for frame time here)
        key_resp_instr_main.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_resp_instr_main.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_resp_instr_main.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_resp_instr_main.clearEvents(); });
      }
      
      // if key_resp_instr_main is active this frame...
      if (key_resp_instr_main.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_resp_instr_main.getKeys({
          keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
          waitRelease: false
        });
        _key_resp_instr_main_allKeys = _key_resp_instr_main_allKeys.concat(theseKeys);
        if (_key_resp_instr_main_allKeys.length > 0) {
          key_resp_instr_main.keys = _key_resp_instr_main_allKeys[_key_resp_instr_main_allKeys.length - 1].name;  // just the last key pressed
          key_resp_instr_main.rt = _key_resp_instr_main_allKeys[_key_resp_instr_main_allKeys.length - 1].rt;
          key_resp_instr_main.duration = _key_resp_instr_main_allKeys[_key_resp_instr_main_allKeys.length - 1].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      instr_mainComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function instr_mainRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'instr_main' ---
      instr_mainComponents.forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('instr_main.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_resp_instr_main.corr, level);
      }
      psychoJS.experiment.addData('key_resp_instr_main.keys', key_resp_instr_main.keys);
      if (typeof key_resp_instr_main.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_resp_instr_main.rt', key_resp_instr_main.rt);
          psychoJS.experiment.addData('key_resp_instr_main.duration', key_resp_instr_main.duration);
          routineTimer.reset();
          }
      
      key_resp_instr_main.stop();
      // the Routine "instr_main" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var preinstrMaxDurationReached;
var _key_resp_preinstr_allKeys;
var preinstrMaxDuration;
var preinstrComponents;
function preinstrRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'preinstr' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      preinstrClock.reset();
      routineTimer.reset();
      preinstrMaxDurationReached = false;
      // update component parameters for each repeat
      key_resp_preinstr.keys = undefined;
      key_resp_preinstr.rt = undefined;
      _key_resp_preinstr_allKeys = [];
      psychoJS.experiment.addData('preinstr.started', globalClock.getTime());
      preinstrMaxDuration = null
      // keep track of which components have finished
      preinstrComponents = [];
      preinstrComponents.push(text_preinstr);
      preinstrComponents.push(key_resp_preinstr);
      
      preinstrComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  
function preinstrRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'preinstr' ---
      // get current time
      t = preinstrClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *text_preinstr* updates
      if (t >= 0.1 && text_preinstr.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        text_preinstr.tStart = t;  // (not accounting for frame time here)
        text_preinstr.frameNStart = frameN;  // exact frame index
        
        text_preinstr.setAutoDraw(true);
      }
      
      
      // if text_preinstr is active this frame...
      if (text_preinstr.status === PsychoJS.Status.STARTED) {
      }
      
      
      // *key_resp_preinstr* updates
      if (t >= 0.1 && key_resp_preinstr.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_resp_preinstr.tStart = t;  // (not accounting for frame time here)
        key_resp_preinstr.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_resp_preinstr.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_resp_preinstr.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_resp_preinstr.clearEvents(); });
      }
      
      // if key_resp_preinstr is active this frame...
      if (key_resp_preinstr.status === PsychoJS.Status.STARTED) {
        let theseKeys = key_resp_preinstr.getKeys({
          keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
          waitRelease: false
        });
        _key_resp_preinstr_allKeys = _key_resp_preinstr_allKeys.concat(theseKeys);
        if (_key_resp_preinstr_allKeys.length > 0) {
          key_resp_preinstr.keys = _key_resp_preinstr_allKeys[_key_resp_preinstr_allKeys.length - 1].name;  // just the last key pressed
          key_resp_preinstr.rt = _key_resp_preinstr_allKeys[_key_resp_preinstr_allKeys.length - 1].rt;
          key_resp_preinstr.duration = _key_resp_preinstr_allKeys[_key_resp_preinstr_allKeys.length - 1].duration;
          // a response ends the routine
          continueRoutine = false;
        }
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      preinstrComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function preinstrRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'preinstr' ---
      preinstrComponents.forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('preinstr.stopped', globalClock.getTime());
      // update the trial handler
      if (currentLoop instanceof MultiStairHandler) {
        currentLoop.addResponse(key_resp_preinstr.corr, level);
      }
      psychoJS.experiment.addData('key_resp_preinstr.keys', key_resp_preinstr.keys);
      if (typeof key_resp_preinstr.keys !== 'undefined') {  // we had a response
          psychoJS.experiment.addData('key_resp_preinstr.rt', key_resp_preinstr.rt);
          psychoJS.experiment.addData('key_resp_preinstr.duration', key_resp_preinstr.duration);
          routineTimer.reset();
          }
      
      key_resp_preinstr.stop();
      // the Routine "preinstr" was not non-slip safe, so reset the non-slip timer
      routineTimer.reset();
      
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var main_calibrationMaxDurationReached;
var main_calibrationMaxDuration;
var main_calibrationComponents;
function main_calibrationRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'main_calibration' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      main_calibrationClock.reset(routineTimer.getTime());
      routineTimer.add(1.000000);
      main_calibrationMaxDurationReached = false;
      // update component parameters for each repeat
      psychoJS.experiment.addData('main_calibration.started', globalClock.getTime());
      main_calibrationMaxDuration = null
      // keep track of which components have finished
      main_calibrationComponents = [];
      main_calibrationComponents.push(text_3);
      
      main_calibrationComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  
function main_calibrationRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'main_calibration' ---
      // get current time
      t = main_calibrationClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *text_3* updates
      if (t >= 0.0 && text_3.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        text_3.tStart = t;  // (not accounting for frame time here)
        text_3.frameNStart = frameN;  // exact frame index
        
        text_3.setAutoDraw(true);
      }
      
      
      // if text_3 is active this frame...
      if (text_3.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 1.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (text_3.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        text_3.tStop = t;  // not accounting for scr refresh
        text_3.frameNStop = frameN;  // exact frame index
        // update status
        text_3.status = PsychoJS.Status.FINISHED;
        text_3.setAutoDraw(false);
      }
      
      // check for quit (typically the Esc key)
      if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
        return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
      }
      
      // check if the Routine should terminate
      if (!continueRoutine) {  // a component has requested a forced-end of Routine
        routineForceEnded = true;
        return Scheduler.Event.NEXT;
      }
      
      continueRoutine = false;  // reverts to True if at least one component still running
      main_calibrationComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
          continueRoutine = true;
        }
      });
      
      // refresh the screen if continuing
      if (continueRoutine && routineTimer.getTime() > 0) {
        return Scheduler.Event.FLIP_REPEAT;
      } else {
        return Scheduler.Event.NEXT;
      }
    };
  }
  
  
function main_calibrationRoutineEnd(snapshot) {
    return async function () {
      //--- Ending Routine 'main_calibration' ---
      main_calibrationComponents.forEach( function(thisComponent) {
        if (typeof thisComponent.setAutoDraw === 'function') {
          thisComponent.setAutoDraw(false);
        }
      });
      psychoJS.experiment.addData('main_calibration.stopped', globalClock.getTime());
      if (routineForceEnded) {
          routineTimer.reset();} else if (main_calibrationMaxDurationReached) {
          main_calibrationClock.add(main_calibrationMaxDuration);
      } else {
          main_calibrationClock.add(1.000000);
      }
      // Routines running outside a loop should always advance the datafile row
      if (currentLoop === psychoJS.experiment) {
        psychoJS.experiment.nextEntry(snapshot);
      }
      return Scheduler.Event.NEXT;
    }
  }
  
  
var readingMaxDurationReached;
var _key_resp_main_stop_allKeys;
var readingMaxDuration;
var readingComponents;
function readingRoutineBegin(snapshot) {
    return async function () {
      TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
      
      //--- Prepare to start Routine 'reading' ---
      t = 0;
      frameN = -1;
      continueRoutine = true; // until we're told otherwise
      // keep track of whether this Routine was forcibly ended
      routineForceEnded = false;
      readingClock.reset();
      routineTimer.reset();
      readingMaxDurationReached = false;
      // update component parameters for each repeat
      text_main.setText(text);
      key_resp_main_stop.keys = undefined;
      key_resp_main_stop.rt = undefined;
      _key_resp_main_stop_allKeys = [];
      image_main.setImage(imageperif);
      psychoJS.experiment.addData('reading.started', globalClock.getTime());
      readingMaxDuration = null
      // keep track of which components have finished
      readingComponents = [];
      readingComponents.push(text_main);
      readingComponents.push(key_resp_main_stop);
      readingComponents.push(image_main);
      
      readingComponents.forEach( function(thisComponent) {
        if ('status' in thisComponent)
          thisComponent.status = PsychoJS.Status.NOT_STARTED;
         });
      return Scheduler.Event.NEXT;
    }
  }
  
  
function readingRoutineEachFrame() {
    return async function () {
      //--- Loop for each frame of Routine 'reading' ---
      // get current time
      t = readingClock.getTime();
      frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
      // update/draw components on each frame
      
      // *text_main* updates
      if (t >= 0.0 && text_main.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        text_main.tStart = t;  // (not accounting for frame time here)
        text_main.frameNStart = frameN;  // exact frame index
        
        text_main.setAutoDraw(true);
      }
      
      
      // if text_main is active this frame...
      if (text_main.status === PsychoJS.Status.STARTED) {
      }
      
      frameRemains = 0.0 + 90.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (text_main.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        text_main.tStop = t;  // not accounting for scr refresh
        text_main.frameNStop = frameN;  // exact frame index
        // update status
        text_main.status = PsychoJS.Status.FINISHED;
        text_main.setAutoDraw(false);
      }
      
      
      // *key_resp_main_stop* updates
      if (t >= 5.0 && key_resp_main_stop.status === PsychoJS.Status.NOT_STARTED) {
        // keep track of start time/frame for later
        key_resp_main_stop.tStart = t;  // (not accounting for frame time here)
        key_resp_main_stop.frameNStart = frameN;  // exact frame index
        
        // keyboard checking is just starting
        psychoJS.window.callOnFlip(function() { key_resp_main_stop.clock.reset(); });  // t=0 on next screen flip
        psychoJS.window.callOnFlip(function() { key_resp_main_stop.start(); }); // start on screen flip
        psychoJS.window.callOnFlip(function() { key_resp_main_stop.clearEvents(); });
      }
      frameRemains = 5.0 + 85.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
      if (key_resp_main_stop.status === PsychoJS.Status.STARTED && t >= frameRemains) {
        // keep track of stop time/frame for later
        key_resp_main_stop.tStop = t;  // not accounting for scr refresh
        key_resp_main_stop.frameNStop = frameN;  // exact frame index
        // update status
        key_resp_main_stop.status = PsychoJS.Status.FINISHED;
        frameRemains = 5.0 + 85.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (key_resp_main_stop.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          key_resp_main_stop.tStop = t;  // not accounting for scr refresh
          key_resp_main_stop.frameNStop = frameN;  // exact frame index
          // update status
          key_resp_main_stop.status = PsychoJS.Status.FINISHED;
          key_resp_main_stop.status = PsychoJS.Status.FINISHED;
            }
          
        }
        
        // if key_resp_main_stop is active this frame...
        if (key_resp_main_stop.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_resp_main_stop.getKeys({
            keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
            waitRelease: false
          });
          _key_resp_main_stop_allKeys = _key_resp_main_stop_allKeys.concat(theseKeys);
          if (_key_resp_main_stop_allKeys.length > 0) {
            key_resp_main_stop.keys = _key_resp_main_stop_allKeys[_key_resp_main_stop_allKeys.length - 1].name;  // just the last key pressed
            key_resp_main_stop.rt = _key_resp_main_stop_allKeys[_key_resp_main_stop_allKeys.length - 1].rt;
            key_resp_main_stop.duration = _key_resp_main_stop_allKeys[_key_resp_main_stop_allKeys.length - 1].duration;
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        
        // *image_main* updates
        if (t >= time_imagge && image_main.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          image_main.tStart = t;  // (not accounting for frame time here)
          image_main.frameNStart = frameN;  // exact frame index
          
          image_main.setAutoDraw(true);
        }
        
        
        // if image_main is active this frame...
        if (image_main.status === PsychoJS.Status.STARTED) {
        }
        
        frameRemains = time_imagge + 90.0 - psychoJS.window.monitorFramePeriod * 0.75;// most of one frame period left
        if (image_main.status === PsychoJS.Status.STARTED && t >= frameRemains) {
          // keep track of stop time/frame for later
          image_main.tStop = t;  // not accounting for scr refresh
          image_main.frameNStop = frameN;  // exact frame index
          // update status
          image_main.status = PsychoJS.Status.FINISHED;
          image_main.setAutoDraw(false);
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        readingComponents.forEach( function(thisComponent) {
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
          }
        });
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function readingRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'reading' ---
        readingComponents.forEach( function(thisComponent) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        });
        psychoJS.experiment.addData('reading.stopped', globalClock.getTime());
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_resp_main_stop.corr, level);
        }
        psychoJS.experiment.addData('key_resp_main_stop.keys', key_resp_main_stop.keys);
        if (typeof key_resp_main_stop.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_resp_main_stop.rt', key_resp_main_stop.rt);
            psychoJS.experiment.addData('key_resp_main_stop.duration', key_resp_main_stop.duration);
            routineTimer.reset();
            }
        
        key_resp_main_stop.stop();
        // the Routine "reading" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
var testMaxDurationReached;
var _key_resp_questions_main_allKeys;
var testMaxDuration;
var testComponents;
function testRoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'test' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        testClock.reset();
        routineTimer.reset();
        testMaxDurationReached = false;
        // update component parameters for each repeat
        text_questions_mainpart.setText(questions_test_main1);
        key_resp_questions_main.keys = undefined;
        key_resp_questions_main.rt = undefined;
        _key_resp_questions_main_allKeys = [];
        psychoJS.experiment.addData('test.started', globalClock.getTime());
        testMaxDuration = null
        // keep track of which components have finished
        testComponents = [];
        testComponents.push(text_questions_mainpart);
        testComponents.push(key_resp_questions_main);
        
        testComponents.forEach( function(thisComponent) {
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
           });
        return Scheduler.Event.NEXT;
      }
    }
    
    
function testRoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'test' ---
        // get current time
        t = testClock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *text_questions_mainpart* updates
        if (t >= 0.3 && text_questions_mainpart.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          text_questions_mainpart.tStart = t;  // (not accounting for frame time here)
          text_questions_mainpart.frameNStart = frameN;  // exact frame index
          
          text_questions_mainpart.setAutoDraw(true);
        }
        
        
        // if text_questions_mainpart is active this frame...
        if (text_questions_mainpart.status === PsychoJS.Status.STARTED) {
        }
        
        
        // *key_resp_questions_main* updates
        if (t >= 0.3 && key_resp_questions_main.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_resp_questions_main.tStart = t;  // (not accounting for frame time here)
          key_resp_questions_main.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_resp_questions_main.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main.clearEvents(); });
        }
        
        // if key_resp_questions_main is active this frame...
        if (key_resp_questions_main.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_resp_questions_main.getKeys({
            keyList: typeof ['1','2','3','4'] === 'string' ? [['1','2','3','4']] : ['1','2','3','4'], 
            waitRelease: false
          });
          _key_resp_questions_main_allKeys = _key_resp_questions_main_allKeys.concat(theseKeys);
          if (_key_resp_questions_main_allKeys.length > 0) {
            key_resp_questions_main.keys = _key_resp_questions_main_allKeys[_key_resp_questions_main_allKeys.length - 1].name;  // just the last key pressed
            key_resp_questions_main.rt = _key_resp_questions_main_allKeys[_key_resp_questions_main_allKeys.length - 1].rt;
            key_resp_questions_main.duration = _key_resp_questions_main_allKeys[_key_resp_questions_main_allKeys.length - 1].duration;
            // was this correct?
            if (key_resp_questions_main.keys == corr1) {
                key_resp_questions_main.corr = 1;
            } else {
                key_resp_questions_main.corr = 0;
            }
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        testComponents.forEach( function(thisComponent) {
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
          }
        });
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function testRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'test' ---
        testComponents.forEach( function(thisComponent) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        });
        psychoJS.experiment.addData('test.stopped', globalClock.getTime());
        // was no response the correct answer?!
        if (key_resp_questions_main.keys === undefined) {
          if (['None','none',undefined].includes(corr1)) {
             key_resp_questions_main.corr = 1;  // correct non-response
          } else {
             key_resp_questions_main.corr = 0;  // failed to respond (incorrectly)
          }
        }
        // store data for current loop
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_resp_questions_main.corr, level);
        }
        psychoJS.experiment.addData('key_resp_questions_main.keys', key_resp_questions_main.keys);
        psychoJS.experiment.addData('key_resp_questions_main.corr', key_resp_questions_main.corr);
        if (typeof key_resp_questions_main.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_resp_questions_main.rt', key_resp_questions_main.rt);
            psychoJS.experiment.addData('key_resp_questions_main.duration', key_resp_questions_main.duration);
            routineTimer.reset();
            }
        
        key_resp_questions_main.stop();
        // the Routine "test" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
var test2MaxDurationReached;
var _key_resp_questions_main_2_allKeys;
var test2MaxDuration;
var test2Components;
function test2RoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'test2' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        test2Clock.reset();
        routineTimer.reset();
        test2MaxDurationReached = false;
        // update component parameters for each repeat
        text_questions_mainpart_2.setText(questions_test_main2);
        key_resp_questions_main_2.keys = undefined;
        key_resp_questions_main_2.rt = undefined;
        _key_resp_questions_main_2_allKeys = [];
        psychoJS.experiment.addData('test2.started', globalClock.getTime());
        test2MaxDuration = null
        // keep track of which components have finished
        test2Components = [];
        test2Components.push(text_questions_mainpart_2);
        test2Components.push(key_resp_questions_main_2);
        
        test2Components.forEach( function(thisComponent) {
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
           });
        return Scheduler.Event.NEXT;
      }
    }
    
    
function test2RoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'test2' ---
        // get current time
        t = test2Clock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *text_questions_mainpart_2* updates
        if (t >= 0.3 && text_questions_mainpart_2.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          text_questions_mainpart_2.tStart = t;  // (not accounting for frame time here)
          text_questions_mainpart_2.frameNStart = frameN;  // exact frame index
          
          text_questions_mainpart_2.setAutoDraw(true);
        }
        
        
        // if text_questions_mainpart_2 is active this frame...
        if (text_questions_mainpart_2.status === PsychoJS.Status.STARTED) {
        }
        
        
        // *key_resp_questions_main_2* updates
        if (t >= 0.3 && key_resp_questions_main_2.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_resp_questions_main_2.tStart = t;  // (not accounting for frame time here)
          key_resp_questions_main_2.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_2.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_2.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_2.clearEvents(); });
        }
        
        // if key_resp_questions_main_2 is active this frame...
        if (key_resp_questions_main_2.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_resp_questions_main_2.getKeys({
            keyList: typeof ['1','2','3','4'] === 'string' ? [['1','2','3','4']] : ['1','2','3','4'], 
            waitRelease: false
          });
          _key_resp_questions_main_2_allKeys = _key_resp_questions_main_2_allKeys.concat(theseKeys);
          if (_key_resp_questions_main_2_allKeys.length > 0) {
            key_resp_questions_main_2.keys = _key_resp_questions_main_2_allKeys[_key_resp_questions_main_2_allKeys.length - 1].name;  // just the last key pressed
            key_resp_questions_main_2.rt = _key_resp_questions_main_2_allKeys[_key_resp_questions_main_2_allKeys.length - 1].rt;
            key_resp_questions_main_2.duration = _key_resp_questions_main_2_allKeys[_key_resp_questions_main_2_allKeys.length - 1].duration;
            // was this correct?
            if (key_resp_questions_main_2.keys == corr2) {
                key_resp_questions_main_2.corr = 1;
            } else {
                key_resp_questions_main_2.corr = 0;
            }
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        test2Components.forEach( function(thisComponent) {
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
          }
        });
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function test2RoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'test2' ---
        test2Components.forEach( function(thisComponent) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        });
        psychoJS.experiment.addData('test2.stopped', globalClock.getTime());
        // was no response the correct answer?!
        if (key_resp_questions_main_2.keys === undefined) {
          if (['None','none',undefined].includes(corr2)) {
             key_resp_questions_main_2.corr = 1;  // correct non-response
          } else {
             key_resp_questions_main_2.corr = 0;  // failed to respond (incorrectly)
          }
        }
        // store data for current loop
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_resp_questions_main_2.corr, level);
        }
        psychoJS.experiment.addData('key_resp_questions_main_2.keys', key_resp_questions_main_2.keys);
        psychoJS.experiment.addData('key_resp_questions_main_2.corr', key_resp_questions_main_2.corr);
        if (typeof key_resp_questions_main_2.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_resp_questions_main_2.rt', key_resp_questions_main_2.rt);
            psychoJS.experiment.addData('key_resp_questions_main_2.duration', key_resp_questions_main_2.duration);
            routineTimer.reset();
            }
        
        key_resp_questions_main_2.stop();
        // the Routine "test2" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
var test3MaxDurationReached;
var _key_resp_questions_main_3_allKeys;
var test3MaxDuration;
var test3Components;
function test3RoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'test3' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        test3Clock.reset();
        routineTimer.reset();
        test3MaxDurationReached = false;
        // update component parameters for each repeat
        text_questions_mainpart_3.setText(questions_test_main3);
        key_resp_questions_main_3.keys = undefined;
        key_resp_questions_main_3.rt = undefined;
        _key_resp_questions_main_3_allKeys = [];
        psychoJS.experiment.addData('test3.started', globalClock.getTime());
        test3MaxDuration = null
        // keep track of which components have finished
        test3Components = [];
        test3Components.push(text_questions_mainpart_3);
        test3Components.push(key_resp_questions_main_3);
        
        test3Components.forEach( function(thisComponent) {
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
           });
        return Scheduler.Event.NEXT;
      }
    }
    
    
function test3RoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'test3' ---
        // get current time
        t = test3Clock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *text_questions_mainpart_3* updates
        if (t >= 0.3 && text_questions_mainpart_3.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          text_questions_mainpart_3.tStart = t;  // (not accounting for frame time here)
          text_questions_mainpart_3.frameNStart = frameN;  // exact frame index
          
          text_questions_mainpart_3.setAutoDraw(true);
        }
        
        
        // if text_questions_mainpart_3 is active this frame...
        if (text_questions_mainpart_3.status === PsychoJS.Status.STARTED) {
        }
        
        
        // *key_resp_questions_main_3* updates
        if (t >= 0.3 && key_resp_questions_main_3.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_resp_questions_main_3.tStart = t;  // (not accounting for frame time here)
          key_resp_questions_main_3.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_3.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_3.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_3.clearEvents(); });
        }
        
        // if key_resp_questions_main_3 is active this frame...
        if (key_resp_questions_main_3.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_resp_questions_main_3.getKeys({
            keyList: typeof ['1','2','3','4'] === 'string' ? [['1','2','3','4']] : ['1','2','3','4'], 
            waitRelease: false
          });
          _key_resp_questions_main_3_allKeys = _key_resp_questions_main_3_allKeys.concat(theseKeys);
          if (_key_resp_questions_main_3_allKeys.length > 0) {
            key_resp_questions_main_3.keys = _key_resp_questions_main_3_allKeys[_key_resp_questions_main_3_allKeys.length - 1].name;  // just the last key pressed
            key_resp_questions_main_3.rt = _key_resp_questions_main_3_allKeys[_key_resp_questions_main_3_allKeys.length - 1].rt;
            key_resp_questions_main_3.duration = _key_resp_questions_main_3_allKeys[_key_resp_questions_main_3_allKeys.length - 1].duration;
            // was this correct?
            if (key_resp_questions_main_3.keys == corr3) {
                key_resp_questions_main_3.corr = 1;
            } else {
                key_resp_questions_main_3.corr = 0;
            }
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        test3Components.forEach( function(thisComponent) {
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
          }
        });
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function test3RoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'test3' ---
        test3Components.forEach( function(thisComponent) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        });
        psychoJS.experiment.addData('test3.stopped', globalClock.getTime());
        // was no response the correct answer?!
        if (key_resp_questions_main_3.keys === undefined) {
          if (['None','none',undefined].includes(corr3)) {
             key_resp_questions_main_3.corr = 1;  // correct non-response
          } else {
             key_resp_questions_main_3.corr = 0;  // failed to respond (incorrectly)
          }
        }
        // store data for current loop
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_resp_questions_main_3.corr, level);
        }
        psychoJS.experiment.addData('key_resp_questions_main_3.keys', key_resp_questions_main_3.keys);
        psychoJS.experiment.addData('key_resp_questions_main_3.corr', key_resp_questions_main_3.corr);
        if (typeof key_resp_questions_main_3.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_resp_questions_main_3.rt', key_resp_questions_main_3.rt);
            psychoJS.experiment.addData('key_resp_questions_main_3.duration', key_resp_questions_main_3.duration);
            routineTimer.reset();
            }
        
        key_resp_questions_main_3.stop();
        // the Routine "test3" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
var test4MaxDurationReached;
var _key_resp_questions_main_4_allKeys;
var test4MaxDuration;
var test4Components;
function test4RoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'test4' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        test4Clock.reset();
        routineTimer.reset();
        test4MaxDurationReached = false;
        // update component parameters for each repeat
        text_questions_mainpart_4.setText(questions_test_main4);
        key_resp_questions_main_4.keys = undefined;
        key_resp_questions_main_4.rt = undefined;
        _key_resp_questions_main_4_allKeys = [];
        psychoJS.experiment.addData('test4.started', globalClock.getTime());
        test4MaxDuration = null
        // keep track of which components have finished
        test4Components = [];
        test4Components.push(text_questions_mainpart_4);
        test4Components.push(key_resp_questions_main_4);
        
        test4Components.forEach( function(thisComponent) {
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
           });
        return Scheduler.Event.NEXT;
      }
    }
    
    
function test4RoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'test4' ---
        // get current time
        t = test4Clock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *text_questions_mainpart_4* updates
        if (t >= 0.3 && text_questions_mainpart_4.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          text_questions_mainpart_4.tStart = t;  // (not accounting for frame time here)
          text_questions_mainpart_4.frameNStart = frameN;  // exact frame index
          
          text_questions_mainpart_4.setAutoDraw(true);
        }
        
        
        // if text_questions_mainpart_4 is active this frame...
        if (text_questions_mainpart_4.status === PsychoJS.Status.STARTED) {
        }
        
        
        // *key_resp_questions_main_4* updates
        if (t >= 0.3 && key_resp_questions_main_4.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_resp_questions_main_4.tStart = t;  // (not accounting for frame time here)
          key_resp_questions_main_4.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_4.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_4.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_4.clearEvents(); });
        }
        
        // if key_resp_questions_main_4 is active this frame...
        if (key_resp_questions_main_4.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_resp_questions_main_4.getKeys({
            keyList: typeof ['1','2','3','4'] === 'string' ? [['1','2','3','4']] : ['1','2','3','4'], 
            waitRelease: false
          });
          _key_resp_questions_main_4_allKeys = _key_resp_questions_main_4_allKeys.concat(theseKeys);
          if (_key_resp_questions_main_4_allKeys.length > 0) {
            key_resp_questions_main_4.keys = _key_resp_questions_main_4_allKeys[_key_resp_questions_main_4_allKeys.length - 1].name;  // just the last key pressed
            key_resp_questions_main_4.rt = _key_resp_questions_main_4_allKeys[_key_resp_questions_main_4_allKeys.length - 1].rt;
            key_resp_questions_main_4.duration = _key_resp_questions_main_4_allKeys[_key_resp_questions_main_4_allKeys.length - 1].duration;
            // was this correct?
            if (key_resp_questions_main_4.keys == corr4) {
                key_resp_questions_main_4.corr = 1;
            } else {
                key_resp_questions_main_4.corr = 0;
            }
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        test4Components.forEach( function(thisComponent) {
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
          }
        });
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function test4RoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'test4' ---
        test4Components.forEach( function(thisComponent) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        });
        psychoJS.experiment.addData('test4.stopped', globalClock.getTime());
        // was no response the correct answer?!
        if (key_resp_questions_main_4.keys === undefined) {
          if (['None','none',undefined].includes(corr4)) {
             key_resp_questions_main_4.corr = 1;  // correct non-response
          } else {
             key_resp_questions_main_4.corr = 0;  // failed to respond (incorrectly)
          }
        }
        // store data for current loop
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_resp_questions_main_4.corr, level);
        }
        psychoJS.experiment.addData('key_resp_questions_main_4.keys', key_resp_questions_main_4.keys);
        psychoJS.experiment.addData('key_resp_questions_main_4.corr', key_resp_questions_main_4.corr);
        if (typeof key_resp_questions_main_4.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_resp_questions_main_4.rt', key_resp_questions_main_4.rt);
            psychoJS.experiment.addData('key_resp_questions_main_4.duration', key_resp_questions_main_4.duration);
            routineTimer.reset();
            }
        
        key_resp_questions_main_4.stop();
        // the Routine "test4" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
var test5MaxDurationReached;
var _key_resp_questions_main_5_allKeys;
var test5MaxDuration;
var test5Components;
function test5RoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'test5' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        test5Clock.reset();
        routineTimer.reset();
        test5MaxDurationReached = false;
        // update component parameters for each repeat
        text_questions_mainpart_5.setText(questions_test_main5);
        key_resp_questions_main_5.keys = undefined;
        key_resp_questions_main_5.rt = undefined;
        _key_resp_questions_main_5_allKeys = [];
        psychoJS.experiment.addData('test5.started', globalClock.getTime());
        test5MaxDuration = null
        // keep track of which components have finished
        test5Components = [];
        test5Components.push(text_questions_mainpart_5);
        test5Components.push(key_resp_questions_main_5);
        
        test5Components.forEach( function(thisComponent) {
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
           });
        return Scheduler.Event.NEXT;
      }
    }
    
    
function test5RoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'test5' ---
        // get current time
        t = test5Clock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *text_questions_mainpart_5* updates
        if (t >= 0.3 && text_questions_mainpart_5.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          text_questions_mainpart_5.tStart = t;  // (not accounting for frame time here)
          text_questions_mainpart_5.frameNStart = frameN;  // exact frame index
          
          text_questions_mainpart_5.setAutoDraw(true);
        }
        
        
        // if text_questions_mainpart_5 is active this frame...
        if (text_questions_mainpart_5.status === PsychoJS.Status.STARTED) {
        }
        
        
        // *key_resp_questions_main_5* updates
        if (t >= 0.3 && key_resp_questions_main_5.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_resp_questions_main_5.tStart = t;  // (not accounting for frame time here)
          key_resp_questions_main_5.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_5.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_5.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_resp_questions_main_5.clearEvents(); });
        }
        
        // if key_resp_questions_main_5 is active this frame...
        if (key_resp_questions_main_5.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_resp_questions_main_5.getKeys({
            keyList: typeof ['1','2','3','4'] === 'string' ? [['1','2','3','4']] : ['1','2','3','4'], 
            waitRelease: false
          });
          _key_resp_questions_main_5_allKeys = _key_resp_questions_main_5_allKeys.concat(theseKeys);
          if (_key_resp_questions_main_5_allKeys.length > 0) {
            key_resp_questions_main_5.keys = _key_resp_questions_main_5_allKeys[_key_resp_questions_main_5_allKeys.length - 1].name;  // just the last key pressed
            key_resp_questions_main_5.rt = _key_resp_questions_main_5_allKeys[_key_resp_questions_main_5_allKeys.length - 1].rt;
            key_resp_questions_main_5.duration = _key_resp_questions_main_5_allKeys[_key_resp_questions_main_5_allKeys.length - 1].duration;
            // was this correct?
            if (key_resp_questions_main_5.keys == corr5) {
                key_resp_questions_main_5.corr = 1;
            } else {
                key_resp_questions_main_5.corr = 0;
            }
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        test5Components.forEach( function(thisComponent) {
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
          }
        });
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function test5RoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'test5' ---
        test5Components.forEach( function(thisComponent) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        });
        psychoJS.experiment.addData('test5.stopped', globalClock.getTime());
        // was no response the correct answer?!
        if (key_resp_questions_main_5.keys === undefined) {
          if (['None','none',undefined].includes(corr5)) {
             key_resp_questions_main_5.corr = 1;  // correct non-response
          } else {
             key_resp_questions_main_5.corr = 0;  // failed to respond (incorrectly)
          }
        }
        // store data for current loop
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_resp_questions_main_5.corr, level);
        }
        psychoJS.experiment.addData('key_resp_questions_main_5.keys', key_resp_questions_main_5.keys);
        psychoJS.experiment.addData('key_resp_questions_main_5.corr', key_resp_questions_main_5.corr);
        if (typeof key_resp_questions_main_5.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_resp_questions_main_5.rt', key_resp_questions_main_5.rt);
            psychoJS.experiment.addData('key_resp_questions_main_5.duration', key_resp_questions_main_5.duration);
            routineTimer.reset();
            }
        
        key_resp_questions_main_5.stop();
        // the Routine "test5" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
var endMaxDurationReached;
var _key_resp_final_allKeys;
var endMaxDuration;
var endComponents;
function endRoutineBegin(snapshot) {
      return async function () {
        TrialHandler.fromSnapshot(snapshot); // ensure that .thisN vals are up to date
        
        //--- Prepare to start Routine 'end' ---
        t = 0;
        frameN = -1;
        continueRoutine = true; // until we're told otherwise
        // keep track of whether this Routine was forcibly ended
        routineForceEnded = false;
        endClock.reset();
        routineTimer.reset();
        endMaxDurationReached = false;
        // update component parameters for each repeat
        key_resp_final.keys = undefined;
        key_resp_final.rt = undefined;
        _key_resp_final_allKeys = [];
        psychoJS.experiment.addData('end.started', globalClock.getTime());
        endMaxDuration = null
        // keep track of which components have finished
        endComponents = [];
        endComponents.push(text_final);
        endComponents.push(key_resp_final);
        
        endComponents.forEach( function(thisComponent) {
          if ('status' in thisComponent)
            thisComponent.status = PsychoJS.Status.NOT_STARTED;
           });
        return Scheduler.Event.NEXT;
      }
    }
    
    
function endRoutineEachFrame() {
      return async function () {
        //--- Loop for each frame of Routine 'end' ---
        // get current time
        t = endClock.getTime();
        frameN = frameN + 1;// number of completed frames (so 0 is the first frame)
        // update/draw components on each frame
        
        // *text_final* updates
        if (t >= 0.0 && text_final.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          text_final.tStart = t;  // (not accounting for frame time here)
          text_final.frameNStart = frameN;  // exact frame index
          
          text_final.setAutoDraw(true);
        }
        
        
        // if text_final is active this frame...
        if (text_final.status === PsychoJS.Status.STARTED) {
        }
        
        
        // *key_resp_final* updates
        if (t >= 0.0 && key_resp_final.status === PsychoJS.Status.NOT_STARTED) {
          // keep track of start time/frame for later
          key_resp_final.tStart = t;  // (not accounting for frame time here)
          key_resp_final.frameNStart = frameN;  // exact frame index
          
          // keyboard checking is just starting
          psychoJS.window.callOnFlip(function() { key_resp_final.clock.reset(); });  // t=0 on next screen flip
          psychoJS.window.callOnFlip(function() { key_resp_final.start(); }); // start on screen flip
          psychoJS.window.callOnFlip(function() { key_resp_final.clearEvents(); });
        }
        
        // if key_resp_final is active this frame...
        if (key_resp_final.status === PsychoJS.Status.STARTED) {
          let theseKeys = key_resp_final.getKeys({
            keyList: typeof 'space' === 'string' ? ['space'] : 'space', 
            waitRelease: false
          });
          _key_resp_final_allKeys = _key_resp_final_allKeys.concat(theseKeys);
          if (_key_resp_final_allKeys.length > 0) {
            key_resp_final.keys = _key_resp_final_allKeys[_key_resp_final_allKeys.length - 1].name;  // just the last key pressed
            key_resp_final.rt = _key_resp_final_allKeys[_key_resp_final_allKeys.length - 1].rt;
            key_resp_final.duration = _key_resp_final_allKeys[_key_resp_final_allKeys.length - 1].duration;
            // a response ends the routine
            continueRoutine = false;
          }
        }
        
        // check for quit (typically the Esc key)
        if (psychoJS.experiment.experimentEnded || psychoJS.eventManager.getKeys({keyList:['escape']}).length > 0) {
          return quitPsychoJS('The [Escape] key was pressed. Goodbye!', false);
        }
        
        // check if the Routine should terminate
        if (!continueRoutine) {  // a component has requested a forced-end of Routine
          routineForceEnded = true;
          return Scheduler.Event.NEXT;
        }
        
        continueRoutine = false;  // reverts to True if at least one component still running
        endComponents.forEach( function(thisComponent) {
          if ('status' in thisComponent && thisComponent.status !== PsychoJS.Status.FINISHED) {
            continueRoutine = true;
          }
        });
        
        // refresh the screen if continuing
        if (continueRoutine) {
          return Scheduler.Event.FLIP_REPEAT;
        } else {
          return Scheduler.Event.NEXT;
        }
      };
    }
    
    
function endRoutineEnd(snapshot) {
      return async function () {
        //--- Ending Routine 'end' ---
        endComponents.forEach( function(thisComponent) {
          if (typeof thisComponent.setAutoDraw === 'function') {
            thisComponent.setAutoDraw(false);
          }
        });
        psychoJS.experiment.addData('end.stopped', globalClock.getTime());
        // update the trial handler
        if (currentLoop instanceof MultiStairHandler) {
          currentLoop.addResponse(key_resp_final.corr, level);
        }
        psychoJS.experiment.addData('key_resp_final.keys', key_resp_final.keys);
        if (typeof key_resp_final.keys !== 'undefined') {  // we had a response
            psychoJS.experiment.addData('key_resp_final.rt', key_resp_final.rt);
            psychoJS.experiment.addData('key_resp_final.duration', key_resp_final.duration);
            routineTimer.reset();
            }
        
        key_resp_final.stop();
        // the Routine "end" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset();
        
        // Routines running outside a loop should always advance the datafile row
        if (currentLoop === psychoJS.experiment) {
          psychoJS.experiment.nextEntry(snapshot);
        }
        return Scheduler.Event.NEXT;
      }
    }
    
    
function importConditions(currentLoop) {
      return async function () {
        psychoJS.importAttributes(currentLoop.getCurrentTrial());
        return Scheduler.Event.NEXT;
        };
    }
    
    
async function quitPsychoJS(message, isCompleted) {
      // Check for and save orphaned data
      if (psychoJS.experiment.isEntryEmpty()) {
        psychoJS.experiment.nextEntry();
      }
      psychoJS.window.close();
      psychoJS.quit({message: message, isCompleted: isCompleted});
      
      return Scheduler.Event.QUIT;
    }
