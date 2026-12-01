#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
This experiment was created using PsychoPy3 Experiment Builder (v2026.2.5),
    on Ноябрь 30, 2026, at 13:48
If you publish work using this script the most relevant publication is:

    Peirce J, Gray JR, Simpson S, MacAskill M, Höchenberger R, Sogo H, Kastman E, Lindeløv JK. (2019) 
        PsychoPy2: Experiments in behavior made easy Behav Res 51: 195. 
        https://doi.org/10.3758/s13428-018-01193-y

"""

# --- Import packages ---
from psychopy import locale_setup
from psychopy import prefs
from psychopy import plugins
plugins.activatePlugins()
from psychopy import sound, gui, visual, core, data, event, logging, clock, colors, layout, hardware, iohub
from psychopy.tools import environmenttools
from psychopy.constants import (
    NOT_STARTED, STARTED, PLAYING, PAUSED, STOPPED, STOPPING, FINISHED, PRESSED, 
    RELEASED, FOREVER, priority
)

import numpy as np  # whole numpy lib is available, prepend 'np.'
from numpy import (sin, cos, tan, log, log10, pi, average,
                   sqrt, std, deg2rad, rad2deg, linspace, asarray)
from numpy.random import random, randint, normal, shuffle, choice as randchoice
import os  # handy system and path functions
import sys  # to get file system encoding

from psychopy.hardware import keyboard
from psychopy.hardware.eyetracker import EyetrackerCalibration

# --- Setup global variables (available in all functions) ---
# create a device manager to handle hardware (keyboards, mice, mirophones, speakers, etc.)
deviceManager = hardware.DeviceManager()
# ensure that relative paths start from the same directory as this script
_thisDir = os.path.dirname(os.path.abspath(__file__))
# store info about the experiment session
psychopyVersion = '2026.2.5'
expName = 'Matveeva_Kokorin_exp_semantic_peri'  # from the Builder filename that created this script
expVersion = ''
# a list of functions to run when the experiment ends (starts off blank)
runAtExit = []
# information about this experiment
expInfo = {
    'participant': f"{randint(0, 999999):06.0f}",
    'date|hid': data.getDateStr(),
    'expName|hid': expName,
    'expVersion|hid': expVersion,
    'psychopyVersion|hid': psychopyVersion,
}

# --- Define some variables which will change depending on pilot mode ---
'''
To run in pilot mode, either use the run/pilot toggle in Builder, Coder and Runner, 
or run the experiment with `--pilot` as an argument. To change what pilot 
#mode does, check out the 'Pilot mode' tab in preferences.
'''
# work out from system args whether we are running in pilot mode
PILOTING = core.setPilotModeFromArgs()
# start off with values from experiment settings
_fullScr = True
_winSize = (1024, 768)
# if in pilot mode, apply overrides according to preferences
if PILOTING:
    # force windowed mode
    if prefs.piloting['forceWindowed']:
        _fullScr = False
        # set window size
        _winSize = prefs.piloting['forcedWindowSize']
    # replace default participant ID
    if prefs.piloting['replaceParticipantID']:
        expInfo['participant'] = 'pilot'

def showExpInfoDlg(expInfo):
    """
    Show participant info dialog.
    Parameters
    ==========
    expInfo : dict
        Information about this experiment.
    
    Returns
    ==========
    dict
        Information about this experiment.
    """
    # show participant info dialog
    dlg = gui.DlgFromDict(
        dictionary=expInfo, sortKeys=False, title=expName, alwaysOnTop=True
    )
    if dlg.OK == False:
        core.quit()  # user pressed cancel
    # return expInfo
    return expInfo


def setupData(expInfo, dataDir=None):
    """
    Make an ExperimentHandler to handle trials and saving.
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    dataDir : Path, str or None
        Folder to save the data to, leave as None to create a folder in the current directory.    
    Returns
    ==========
    psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    """
    # remove dialog-specific syntax from expInfo
    for key, val in expInfo.copy().items():
        newKey, _ = data.utils.parsePipeSyntax(key)
        expInfo[newKey] = expInfo.pop(key)
    
    # data file name stem = absolute path + name; later add .psyexp, .csv, .log, etc
    if dataDir is None:
        dataDir = _thisDir
    filename = 'data/' + expInfo['participant'] + '_' + expName + '_' + expInfo['date']
    # make sure filename is relative to dataDir
    if os.path.isabs(filename):
        dataDir = os.path.commonprefix([dataDir, filename])
        filename = os.path.relpath(filename, dataDir)
    
    # an ExperimentHandler isn't essential but helps with data saving
    thisExp = data.ExperimentHandler(
        name=expName, version=expVersion,
        extraInfo=expInfo, runtimeInfo=None,
        originPath='C:\\Users\\maria\\OneDrive\\Рабочий стол\\Эксп_Матвеева_Кокорин\\Matveeva_Kokorin_exp_semantic_peri_lastrun.py',
        savePickle=True, saveWideText=True,
        dataFileName=dataDir + os.sep + filename, sortColumns='time'
    )
    # store pilot mode in data file
    thisExp.addData('piloting', PILOTING, priority=priority.LOW)
    thisExp.setPriority('thisRow.t', priority.CRITICAL)
    thisExp.setPriority('expName', priority.LOW)
    # return experiment handler
    return thisExp


def setupLogging(filename):
    """
    Setup a log file and tell it what level to log at.
    
    Parameters
    ==========
    filename : str or pathlib.Path
        Filename to save log file and data files as, doesn't need an extension.
    
    Returns
    ==========
    psychopy.logging.LogFile
        Text stream to receive inputs from the logging system.
    """
    # set how much information should be printed to the console / app
    if PILOTING:
        logging.console.setLevel(
            prefs.piloting['pilotConsoleLoggingLevel']
        )
    else:
        logging.console.setLevel('warning')
    # save a log file for detail verbose info
    logFile = logging.LogFile(filename+'.log')
    if PILOTING:
        logFile.setLevel(
            prefs.piloting['pilotLoggingLevel']
        )
    else:
        logFile.setLevel(
            logging.getLevel('info')
        )
    
    return logFile


def setupWindow(expInfo=None, win=None):
    """
    Setup the Window
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    win : psychopy.visual.Window
        Window to setup - leave as None to create a new window.
    
    Returns
    ==========
    psychopy.visual.Window
        Window in which to run this experiment.
    """
    if PILOTING:
        logging.debug('Fullscreen settings ignored as running in pilot mode.')
    
    if win is None:
        # if not given a window to setup, make one
        win = visual.Window(
            size=_winSize, fullscr=_fullScr, screen=0,
            winType='pyglet', allowGUI=False, allowStencil=False,
            monitor='testMonitor', color=[0,0,0], colorSpace='dkl',
            backgroundImage='', backgroundFit='none',
            blendMode='avg', useFBO=True,
            units='height',
            checkTiming=False  # we're going to do this ourselves in a moment
        )
    else:
        # if we have a window, just set the attributes which are safe to set
        win.color = [0,0,0]
        win.colorSpace = 'dkl'
        win.backgroundImage = ''
        win.backgroundFit = 'none'
        win.units = 'height'
    if expInfo is not None:
        # get/measure frame rate if not already in expInfo
        if win._monitorFrameRate is None:
            win._monitorFrameRate = win.getActualFrameRate(infoMsg='Attempting to measure frame rate of screen, please wait...')
        expInfo['frameRate'] = win._monitorFrameRate
    win.hideMessage()
    if PILOTING:
        # show a visual indicator if we're in piloting mode
        if prefs.piloting['showPilotingIndicator']:
            win.showPilotingIndicator()
        # always show the mouse in piloting mode
        if prefs.piloting['forceMouseVisible']:
            win.mouseVisible = True
    
    return win


def setupDevices(expInfo, thisExp, win):
    """
    Setup whatever devices are available (mouse, keyboard, speaker, eyetracker, etc.) and add them to 
    the device manager (deviceManager)
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    win : psychopy.visual.Window
        Window in which to run this experiment.
    Returns
    ==========
    bool
        True if completed successfully.
    """
    # --- Setup input devices ---
    ioConfig = {}
    ioSession = ioServer = eyetracker = None
    
    # store ioServer object in the device manager
    deviceManager.ioServer = ioServer
    
    # create a default keyboard (e.g. to check for escape)
    if deviceManager.getDevice('defaultKeyboard') is None:
        deviceManager.addDevice(
            deviceClass='keyboard', deviceName='defaultKeyboard', backend='ptb'
        )
    # return True if completed successfully
    return True

def pauseExperiment(thisExp, win=None, timers=[], currentRoutine=None):
    """
    Pause this experiment, preventing the flow from advancing to the next routine until resumed.
    
    Parameters
    ==========
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    win : psychopy.visual.Window
        Window for this experiment.
    timers : list, tuple
        List of timers to reset once pausing is finished.
    currentRoutine : psychopy.data.Routine
        Current Routine we are in at time of pausing, if any. This object tells PsychoPy what Components to pause/play/dispatch.
    """
    # if we are not paused, do nothing
    if thisExp.status != PAUSED:
        return
    
    # start a timer to figure out how long we're paused for
    pauseTimer = core.Clock()
    # pause any playback components
    if currentRoutine is not None:
        for comp in currentRoutine.getPlaybackComponents():
            comp.pause()
    # make sure we have a keyboard
    defaultKeyboard = deviceManager.getDevice('defaultKeyboard')
    if defaultKeyboard is None:
        defaultKeyboard = deviceManager.addKeyboard(
            deviceClass='keyboard',
            deviceName='defaultKeyboard',
            backend='PsychToolbox',
        )
    # run a while loop while we wait to unpause
    while thisExp.status == PAUSED:
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=['escape']):
            endExperiment(thisExp, win=win)
        # dispatch messages on response components
        if currentRoutine is not None:
            for comp in currentRoutine.getDispatchComponents():
                comp.device.dispatchMessages()
        # sleep 1ms so other threads can execute
        clock.time.sleep(0.001)
    # if stop was requested while paused, quit
    if thisExp.status == FINISHED:
        endExperiment(thisExp, win=win)
    # resume any playback components
    if currentRoutine is not None:
        for comp in currentRoutine.getPlaybackComponents():
            comp.play()
    # reset any timers
    for timer in timers:
        timer.addTime(-pauseTimer.getTime())


def run(expInfo, thisExp, win, globalClock=None, thisSession=None):
    """
    Run the experiment flow.
    
    Parameters
    ==========
    expInfo : dict
        Information about this experiment, created by the `setupExpInfo` function.
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    psychopy.visual.Window
        Window in which to run this experiment.
    globalClock : psychopy.core.clock.Clock or None
        Clock to get global time from - supply None to make a new one.
    thisSession : psychopy.session.Session or None
        Handle of the Session object this experiment is being run from, if any.
    """
    # mark experiment as started
    thisExp.status = STARTED
    # update experiment info
    expInfo['date'] = data.getDateStr()
    expInfo['expName'] = expName
    expInfo['expVersion'] = expVersion
    expInfo['psychopyVersion'] = psychopyVersion
    # make sure window is set to foreground to prevent losing focus
    win.winHandle.activate()
    # make sure variables created by exec are available globally
    exec = environmenttools.setExecEnvironment(globals())
    # get device handles from dict of input devices
    ioServer = deviceManager.ioServer
    # get/create a default keyboard (e.g. to check for escape)
    defaultKeyboard = deviceManager.getDevice('defaultKeyboard')
    if defaultKeyboard is None:
        deviceManager.addDevice(
            deviceClass='keyboard', deviceName='defaultKeyboard', backend='PsychToolbox'
        )
    eyetracker = deviceManager.getDevice('eyetracker')
    # make sure we're running in the directory for this experiment
    os.chdir(_thisDir)
    # get filename from ExperimentHandler for convenience
    filename = thisExp.dataFileName
    frameTolerance = 0.001  # how close to onset before 'same' frame
    endExpNow = False  # flag for 'escape' or other condition => quit the exp
    # get frame duration from frame rate in expInfo
    if 'frameRate' in expInfo and expInfo['frameRate'] is not None:
        frameDur = 1.0 / round(expInfo['frameRate'])
    else:
        frameDur = 1.0 / 60.0  # could not measure, so guess
    
    # Start Code - component code to be run after the window creation
    
    # --- Initialize components for Routine "begin" ---
    text_instuction = visual.TextStim(win=win, name='text_instuction',
        text='В этом эксперименте Вам предстоит прочитать несколько коротких отрывков текста и ответить на вопросы по ним. После появления отрывка текста на экране Вам будет дано 1,5 минуты, чтобы ознакомиться с ним. \n\nВнимательно прочитайте текст, когда закончите, нажмите пробел, чтобы перейти к этапу тестирования. На нем Вам необходимо будет ответить на пять вопросов по тексту. Если Вы не помните ответа на вопрос или время закончилось до того, как Вы дочитали отрывок, отмечайте наиболее вероятным вариантом. Эксперимент будет состоять из 16 проб, в каждой из которых будет отрывок текста и вопросы к нему.\n\nВо время эксперимента будет происходить фиксация направления взгляда, пожалуйста, постарайтесь не двигаться во время проб (движения головой, касания руками лица, покачивание ног, зевание). Между пробами у Вас будет возможность сделать короткий перерыв, если необходимо, а перед чтением каждого отрывка будет проводиться короткая калибровка.\n\nЭксперимент займет приблизительно 20 минут. Вы можете прекратить участие в любой момент без объяснения и любых негативных последствий. \n\nПеред началом основного эксперимента мы проведем одну тренировочную пробу.\n\nЕсли готовы продоолжить нажмите пробел\n',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.03, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_instr_finish = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "train_instr" ---
    text_instr = visual.TextStim(win=win, name='text_instr',
        text='Сейчас мы проведем калибровку во время и после которой старайтесь не двигать головой, ногами, не касаться руками лица. Между пробами у вас будет возможность поменять положение тела\n\nВ разных частях экрана будет появляться точка, вам необходимо смотреть на нее. Старайтесь не отводить от нее взгляд\n\nЕсли готовы начать, нажмите пробел',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.03, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_train_instr = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "train_instr_main" ---
    text_train_inst_main = visual.TextStim(win=win, name='text_train_inst_main',
        text='Сейчас мы проведем одну тренировочную пробу\n\nВам будет дано 1,5 минуты, чтобы ознакомиться с отрывком текста. \nВнимательно прочитайте текст, когда закончите, нажмите пробел, чтобы перейти к этапу тестирования. На нем необходимо будет ответить на пять вопросов по тексту, нажав на клавиатуре выбранную цифру ответа.\n\nПожалуйста, постарайтесь не двигаться во время чтения текста (движения головой, касания руками лица, покачивание ног, зевание)\n\nПосле тренировки до начала основного эксперимента у вас будет возможность задать вопросы экспериментатору\n\nЕсли готовы продоолжить нажмите пробел\n',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.03, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "train_main" ---
    text_ttrrr = visual.TextStim(win=win, name='text_ttrrr',
        text='В Мещёрском крае нет никаких особенных красот и богатств, кроме лесов, лугов и прозрачного воздуха. Но все же край этот обладает большой притягательной силой. Он очень скромен — так же, как картины Левитана. Но в нем, как и в этих картинах, заключена вся прелесть и все незаметное на первый взгляд разнообразие русской природы.\nЧто можно увидеть в Мещёрском крае? Цветущие или скошенные луга, сосновые боры, поемные и лесные озера, заросшие черной кугой, стога, пахнущие сухим и теплым сеном. Сено в стогах держит тепло всю зиму.\nМне приходилось ночевать в стогах в октябре, когда трава на рассвете покрывается инеем, как солью. Я вырывал в сене глубокую нору, залезал в нее и всю ночь спал в стогу, будто в запертой комнате. А над лугами шел холодный дождь и ветер налетал косыми ударами.\n',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.03, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    image_train = visual.ImageStim(
        win=win,
        name='image_train', 
        image='C:/Users/maria/OneDrive/Рабочий стол/Эксп_Матвеева_Кокорин/train_forest.jpg', mask=None, anchor='center',
        ori=0.0, pos=(0.628, -0.244), draggable=False, size=(0.256, 0.256),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-1.0)
    key_resp_train_main = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "train_test" ---
    text_test_question = visual.TextStim(win=win, name='text_test_question',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_test_quest = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "instr_main" ---
    text_instr_main = visual.TextStim(win=win, name='text_instr_main',
        text='Вы приступаете к основному этапу эксперимента\n\nСейчас у вас есть возможность задать вопросы по эксперименту\n\nПосле этого мы проведем калибровку, в которой вам необходимо будет следить глазами за точкой на экране. После калибровки во время чтения отрывков текста старайтесь не двигать головой. Калибровка будет повторяться перед началом каждого отрывка для чтения.\n\nВам будет дано 1,5 минуты, чтобы ознакомиться с отрывком текста. \nВнимательно прочитайте текст, когда закончите, нажмите пробел, чтобы перейти к этапу тестирования.\nПосле чтения отрывка текста вам необходимо будет ответить на вопросы по нему, выбрав на клавиатуре нужную цифру ответа.\nВсего будет 16 проб.\n\nЕсли готовы начать основной этап - нажмите пробел',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.03, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_instr_main = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "preinstr" ---
    text_preinstr = visual.TextStim(win=win, name='text_preinstr',
        text='Если необходимо, можете коротко отдохнуть, поменять положение головы\n\nЕсли готовы приступить к калибровке, нажмите пробел',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_preinstr = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "main_calibration" ---
    text_3 = visual.TextStim(win=win, name='text_3',
        text='здесь будет калибровка для основной части',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    
    # --- Initialize components for Routine "reading" ---
    text_main = visual.TextStim(win=win, name='text_main',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.03, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_main_stop = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    image_main = visual.ImageStim(
        win=win,
        name='image_main', 
        image='default.png', mask=None, anchor='center',
        ori=0.0, pos=(0.628, -0.244), draggable=False, size=(0.256, 0.256),
        color=[1,1,1], colorSpace='rgb', opacity=None,
        flipHoriz=False, flipVert=False,
        texRes=128.0, interpolate=True, depth=-2.0)
    
    # --- Initialize components for Routine "test" ---
    text_questions_mainpart = visual.TextStim(win=win, name='text_questions_mainpart',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_questions_main = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "test2" ---
    text_questions_mainpart_2 = visual.TextStim(win=win, name='text_questions_mainpart_2',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_questions_main_2 = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "test3" ---
    text_questions_mainpart_3 = visual.TextStim(win=win, name='text_questions_mainpart_3',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_questions_main_3 = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "test4" ---
    text_questions_mainpart_4 = visual.TextStim(win=win, name='text_questions_mainpart_4',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_questions_main_4 = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "test5" ---
    text_questions_mainpart_5 = visual.TextStim(win=win, name='text_questions_mainpart_5',
        text='',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_questions_main_5 = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # --- Initialize components for Routine "end" ---
    text_final = visual.TextStim(win=win, name='text_final',
        text='Благодарим за прохождение!\n\nДля завершения нажмите на пробел',
        font='Arial',
        pos=(0, 0), draggable=False, height=0.05, wrapWidth=None, ori=0.0, 
        color='white', colorSpace='rgb', opacity=None, 
        languageStyle='LTR',
        depth=0.0);
    key_resp_final = keyboard.Keyboard(deviceName='defaultKeyboard', backend='PsychToolbox')
    
    # create some handy timers
    
    # global clock to track the time since experiment started
    if globalClock is None:
        # create a clock if not given one
        globalClock = core.Clock()
    if isinstance(globalClock, str):
        # if given a string, make a clock accoridng to it
        if globalClock == 'float':
            # get timestamps as a simple value
            globalClock = core.Clock(format='float')
        elif globalClock == 'iso':
            # get timestamps in ISO format
            globalClock = core.Clock(format='%Y-%m-%d_%H:%M:%S.%f%z')
        else:
            # get timestamps in a custom format
            globalClock = core.Clock(format=globalClock)
    if ioServer is not None:
        ioServer.syncClock(globalClock)
    logging.setDefaultClock(globalClock)
    if eyetracker is not None:
        eyetracker.enableEventReporting()
    # routine timer to track time remaining of each (possibly non-slip) routine
    routineTimer = core.Clock()
    win.flip()  # flip window to reset last flip timer
    # store the exact time the global clock started
    expInfo['expStart'] = data.getDateStr(
        format='%Y-%m-%d %Hh%M.%S.%f %z', fractionalSecondDigits=6
    )
    
    # --- Prepare to start Routine "begin" ---
    # create an object to store info about Routine begin
    begin = data.Routine(
        name='begin',
        components=[text_instuction, key_resp_instr_finish],
    )
    begin.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_instr_finish
    key_resp_instr_finish.keys = []
    key_resp_instr_finish.rt = []
    _key_resp_instr_finish_allKeys = []
    # store start times for begin
    begin.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    begin.tStart = globalClock.getTime(format='float')
    begin.status = STARTED
    thisExp.addData('begin.started', begin.tStart)
    begin.maxDuration = None
    # keep track of which components have finished
    beginComponents = begin.components
    for thisComponent in begin.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "begin" ---
    thisExp.currentRoutine = begin
    begin.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_instuction* updates
        
        # if text_instuction is starting this frame...
        if text_instuction.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_instuction.frameNStart = frameN  # exact frame index
            text_instuction.tStart = t  # local t and not account for scr refresh
            text_instuction.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_instuction, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_instuction.started')
            # update status
            text_instuction.status = STARTED
            text_instuction.setAutoDraw(True)
        
        # if text_instuction is active this frame...
        if text_instuction.status == STARTED:
            # update params
            pass
        
        # *key_resp_instr_finish* updates
        waitOnFlip = False
        
        # if key_resp_instr_finish is starting this frame...
        if key_resp_instr_finish.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_instr_finish.frameNStart = frameN  # exact frame index
            key_resp_instr_finish.tStart = t  # local t and not account for scr refresh
            key_resp_instr_finish.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_instr_finish, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_instr_finish.started')
            # update status
            key_resp_instr_finish.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_instr_finish.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_instr_finish.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_instr_finish.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_instr_finish.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_instr_finish_allKeys.extend(theseKeys)
            if len(_key_resp_instr_finish_allKeys):
                key_resp_instr_finish.keys = _key_resp_instr_finish_allKeys[-1].name  # just the last key pressed
                key_resp_instr_finish.rt = _key_resp_instr_finish_allKeys[-1].rt
                key_resp_instr_finish.duration = _key_resp_instr_finish_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=begin,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            begin.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if begin.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in begin.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "begin" ---
    for thisComponent in begin.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for begin
    begin.tStop = globalClock.getTime(format='float')
    begin.tStopRefresh = tThisFlipGlobal
    thisExp.addData('begin.stopped', begin.tStop)
    # check responses
    if key_resp_instr_finish.keys in ['', [], None]:  # No response was made
        key_resp_instr_finish.keys = None
    thisExp.addData('key_resp_instr_finish.keys',key_resp_instr_finish.keys)
    if key_resp_instr_finish.keys != None:  # we had a response
        thisExp.addData('key_resp_instr_finish.rt', key_resp_instr_finish.rt)
        thisExp.addData('key_resp_instr_finish.duration', key_resp_instr_finish.duration)
    thisExp.nextEntry()
    # the Routine "begin" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "train_instr" ---
    # create an object to store info about Routine train_instr
    train_instr = data.Routine(
        name='train_instr',
        components=[text_instr, key_resp_train_instr],
    )
    train_instr.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_train_instr
    key_resp_train_instr.keys = []
    key_resp_train_instr.rt = []
    _key_resp_train_instr_allKeys = []
    # store start times for train_instr
    train_instr.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    train_instr.tStart = globalClock.getTime(format='float')
    train_instr.status = STARTED
    thisExp.addData('train_instr.started', train_instr.tStart)
    train_instr.maxDuration = None
    # keep track of which components have finished
    train_instrComponents = train_instr.components
    for thisComponent in train_instr.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "train_instr" ---
    thisExp.currentRoutine = train_instr
    train_instr.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_instr* updates
        
        # if text_instr is starting this frame...
        if text_instr.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_instr.frameNStart = frameN  # exact frame index
            text_instr.tStart = t  # local t and not account for scr refresh
            text_instr.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_instr, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_instr.started')
            # update status
            text_instr.status = STARTED
            text_instr.setAutoDraw(True)
        
        # if text_instr is active this frame...
        if text_instr.status == STARTED:
            # update params
            pass
        
        # *key_resp_train_instr* updates
        waitOnFlip = False
        
        # if key_resp_train_instr is starting this frame...
        if key_resp_train_instr.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_train_instr.frameNStart = frameN  # exact frame index
            key_resp_train_instr.tStart = t  # local t and not account for scr refresh
            key_resp_train_instr.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_train_instr, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_train_instr.started')
            # update status
            key_resp_train_instr.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_train_instr.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_train_instr.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_train_instr.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_train_instr.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_train_instr_allKeys.extend(theseKeys)
            if len(_key_resp_train_instr_allKeys):
                key_resp_train_instr.keys = _key_resp_train_instr_allKeys[-1].name  # just the last key pressed
                key_resp_train_instr.rt = _key_resp_train_instr_allKeys[-1].rt
                key_resp_train_instr.duration = _key_resp_train_instr_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=train_instr,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            train_instr.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if train_instr.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in train_instr.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "train_instr" ---
    for thisComponent in train_instr.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for train_instr
    train_instr.tStop = globalClock.getTime(format='float')
    train_instr.tStopRefresh = tThisFlipGlobal
    thisExp.addData('train_instr.stopped', train_instr.tStop)
    # check responses
    if key_resp_train_instr.keys in ['', [], None]:  # No response was made
        key_resp_train_instr.keys = None
    thisExp.addData('key_resp_train_instr.keys',key_resp_train_instr.keys)
    if key_resp_train_instr.keys != None:  # we had a response
        thisExp.addData('key_resp_train_instr.rt', key_resp_train_instr.rt)
        thisExp.addData('key_resp_train_instr.duration', key_resp_train_instr.duration)
    thisExp.nextEntry()
    # the Routine "train_instr" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    # define target for calibration_thefirst
    calibration_thefirstTarget = visual.TargetStim(win, 
        name='calibration_thefirstTarget',
        radius=0.01, 
        fillColor='', 
        borderColor='black', 
        lineWidth=2.0, 
        innerRadius=0.0035, 
        innerFillColor='green', 
        innerBorderColor='black', 
        innerLineWidth=2.0,
        colorSpace='hex', 
        units=None
    )
    # define parameters for calibration_thefirst
    calibration_thefirst = EyetrackerCalibration(win, 
        eyetracker, calibration_thefirstTarget,
        units=None, colorSpace='hex',
        progressMode='time', targetDur=1.5, expandScale=1.5,
        targetLayout='NINE_POINTS', randomisePos=True, textColor='white',
        movementAnimation=True, targetDelay=1.0
    )
    # run calibration
    calibration_thefirst.run()
    # clear any keypresses from during calibration_thefirst so they don't interfere with the experiment
    defaultKeyboard.clearEvents()
    thisExp.nextEntry()
    # the Routine "calibration_thefirst" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    # define target for validation_thefirst
    validation_thefirstTarget = visual.TargetStim(win, 
        name='validation_thefirstTarget',
        radius=0.01, fillColor='', borderColor='black', lineWidth=2.0,
        innerRadius=0.0035, innerFillColor='green', innerBorderColor='black', innerLineWidth=2.0,
        colorSpace='rgb', units=None
    )
    # define parameters for validation_thefirst
    validation_thefirst = iohub.ValidationProcedure(win,
        target=validation_thefirstTarget,
        gaze_cursor='green', 
        positions='NINE_POINTS', randomize_positions=True,
        expand_scale=1.5, target_duration=1.5,
        enable_position_animation=True, target_delay=1.0,
        progress_on_key=None, text_color='auto',
        show_results_screen=True, save_results_screen=False,
        color_space='rgb', unit_type=None
    )
    # run validation_thefirst
    validation_thefirst.run()
    # clear any keypresses from during validation_thefirst so they don't interfere with the experiment
    defaultKeyboard.clearEvents()
    thisExp.nextEntry()
    # the Routine "validation_thefirst" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "train_instr_main" ---
    # create an object to store info about Routine train_instr_main
    train_instr_main = data.Routine(
        name='train_instr_main',
        components=[text_train_inst_main, key_resp],
    )
    train_instr_main.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp
    key_resp.keys = []
    key_resp.rt = []
    _key_resp_allKeys = []
    # store start times for train_instr_main
    train_instr_main.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    train_instr_main.tStart = globalClock.getTime(format='float')
    train_instr_main.status = STARTED
    thisExp.addData('train_instr_main.started', train_instr_main.tStart)
    train_instr_main.maxDuration = None
    # keep track of which components have finished
    train_instr_mainComponents = train_instr_main.components
    for thisComponent in train_instr_main.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "train_instr_main" ---
    thisExp.currentRoutine = train_instr_main
    train_instr_main.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_train_inst_main* updates
        
        # if text_train_inst_main is starting this frame...
        if text_train_inst_main.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_train_inst_main.frameNStart = frameN  # exact frame index
            text_train_inst_main.tStart = t  # local t and not account for scr refresh
            text_train_inst_main.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_train_inst_main, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_train_inst_main.started')
            # update status
            text_train_inst_main.status = STARTED
            text_train_inst_main.setAutoDraw(True)
        
        # if text_train_inst_main is active this frame...
        if text_train_inst_main.status == STARTED:
            # update params
            pass
        
        # *key_resp* updates
        waitOnFlip = False
        
        # if key_resp is starting this frame...
        if key_resp.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp.frameNStart = frameN  # exact frame index
            key_resp.tStart = t  # local t and not account for scr refresh
            key_resp.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp.started')
            # update status
            key_resp.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp.status == STARTED and not waitOnFlip:
            theseKeys = key_resp.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_allKeys.extend(theseKeys)
            if len(_key_resp_allKeys):
                key_resp.keys = _key_resp_allKeys[-1].name  # just the last key pressed
                key_resp.rt = _key_resp_allKeys[-1].rt
                key_resp.duration = _key_resp_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=train_instr_main,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            train_instr_main.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if train_instr_main.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in train_instr_main.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "train_instr_main" ---
    for thisComponent in train_instr_main.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for train_instr_main
    train_instr_main.tStop = globalClock.getTime(format='float')
    train_instr_main.tStopRefresh = tThisFlipGlobal
    thisExp.addData('train_instr_main.stopped', train_instr_main.tStop)
    # check responses
    if key_resp.keys in ['', [], None]:  # No response was made
        key_resp.keys = None
    thisExp.addData('key_resp.keys',key_resp.keys)
    if key_resp.keys != None:  # we had a response
        thisExp.addData('key_resp.rt', key_resp.rt)
        thisExp.addData('key_resp.duration', key_resp.duration)
    thisExp.nextEntry()
    # the Routine "train_instr_main" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # --- Prepare to start Routine "train_main" ---
    # create an object to store info about Routine train_main
    train_main = data.Routine(
        name='train_main',
        components=[text_ttrrr, image_train, key_resp_train_main],
    )
    train_main.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_train_main
    key_resp_train_main.keys = []
    key_resp_train_main.rt = []
    _key_resp_train_main_allKeys = []
    # store start times for train_main
    train_main.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    train_main.tStart = globalClock.getTime(format='float')
    train_main.status = STARTED
    thisExp.addData('train_main.started', train_main.tStart)
    train_main.maxDuration = None
    # keep track of which components have finished
    train_mainComponents = train_main.components
    for thisComponent in train_main.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "train_main" ---
    thisExp.currentRoutine = train_main
    train_main.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine and routineTimer.getTime() < 90.0:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_ttrrr* updates
        
        # if text_ttrrr is starting this frame...
        if text_ttrrr.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_ttrrr.frameNStart = frameN  # exact frame index
            text_ttrrr.tStart = t  # local t and not account for scr refresh
            text_ttrrr.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_ttrrr, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_ttrrr.started')
            # update status
            text_ttrrr.status = STARTED
            text_ttrrr.setAutoDraw(True)
        
        # if text_ttrrr is active this frame...
        if text_ttrrr.status == STARTED:
            # update params
            pass
        
        # if text_ttrrr is stopping this frame...
        if text_ttrrr.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > text_ttrrr.tStartRefresh + 90.0-frameTolerance:
                # keep track of stop time/frame for later
                text_ttrrr.tStop = t  # not accounting for scr refresh
                text_ttrrr.tStopRefresh = tThisFlipGlobal  # on global time
                text_ttrrr.frameNStop = frameN  # exact frame index
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_ttrrr.stopped')
                # update status
                text_ttrrr.status = FINISHED
                text_ttrrr.setAutoDraw(False)
        
        # *image_train* updates
        
        # if image_train is starting this frame...
        if image_train.status == NOT_STARTED and tThisFlip >= 7.0-frameTolerance:
            # keep track of start time/frame for later
            image_train.frameNStart = frameN  # exact frame index
            image_train.tStart = t  # local t and not account for scr refresh
            image_train.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(image_train, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'image_train.started')
            # update status
            image_train.status = STARTED
            image_train.setAutoDraw(True)
        
        # if image_train is active this frame...
        if image_train.status == STARTED:
            # update params
            pass
        
        # if image_train is stopping this frame...
        if image_train.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > image_train.tStartRefresh + 83.0-frameTolerance:
                # keep track of stop time/frame for later
                image_train.tStop = t  # not accounting for scr refresh
                image_train.tStopRefresh = tThisFlipGlobal  # on global time
                image_train.frameNStop = frameN  # exact frame index
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'image_train.stopped')
                # update status
                image_train.status = FINISHED
                image_train.setAutoDraw(False)
        
        # *key_resp_train_main* updates
        waitOnFlip = False
        
        # if key_resp_train_main is starting this frame...
        if key_resp_train_main.status == NOT_STARTED and tThisFlip >= 5.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_train_main.frameNStart = frameN  # exact frame index
            key_resp_train_main.tStart = t  # local t and not account for scr refresh
            key_resp_train_main.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_train_main, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_train_main.started')
            # update status
            key_resp_train_main.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_train_main.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_train_main.clearEvents, eventType='keyboard')  # clear events on next screen flip
        
        # if key_resp_train_main is stopping this frame...
        if key_resp_train_main.status == STARTED:
            # is it time to stop? (based on global clock, using actual start)
            if tThisFlipGlobal > key_resp_train_main.tStartRefresh + 85.0-frameTolerance:
                # keep track of stop time/frame for later
                key_resp_train_main.tStop = t  # not accounting for scr refresh
                key_resp_train_main.tStopRefresh = tThisFlipGlobal  # on global time
                key_resp_train_main.frameNStop = frameN  # exact frame index
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_train_main.stopped')
                # update status
                key_resp_train_main.status = FINISHED
                key_resp_train_main.status = FINISHED
        if key_resp_train_main.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_train_main.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_train_main_allKeys.extend(theseKeys)
            if len(_key_resp_train_main_allKeys):
                key_resp_train_main.keys = _key_resp_train_main_allKeys[-1].name  # just the last key pressed
                key_resp_train_main.rt = _key_resp_train_main_allKeys[-1].rt
                key_resp_train_main.duration = _key_resp_train_main_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=train_main,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            train_main.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if train_main.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in train_main.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "train_main" ---
    for thisComponent in train_main.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for train_main
    train_main.tStop = globalClock.getTime(format='float')
    train_main.tStopRefresh = tThisFlipGlobal
    thisExp.addData('train_main.stopped', train_main.tStop)
    # check responses
    if key_resp_train_main.keys in ['', [], None]:  # No response was made
        key_resp_train_main.keys = None
    thisExp.addData('key_resp_train_main.keys',key_resp_train_main.keys)
    if key_resp_train_main.keys != None:  # we had a response
        thisExp.addData('key_resp_train_main.rt', key_resp_train_main.rt)
        thisExp.addData('key_resp_train_main.duration', key_resp_train_main.duration)
    # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
    if train_main.maxDurationReached:
        routineTimer.addTime(-train_main.maxDuration)
    elif train_main.forceEnded:
        routineTimer.reset()
    else:
        routineTimer.addTime(-90.000000)
    thisExp.nextEntry()
    
    # set up handler to look after randomisation of conditions etc
    trials_train_test = data.TrialHandler2(
        name='trials_train_test',
        nReps=1, 
        method='sequential', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions('test_questions.xlsx'), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(trials_train_test)  # add the loop to the experiment
    thisTrials_train_test = trials_train_test.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisTrials_train_test.rgb)
    if thisTrials_train_test != None:
        for paramName in thisTrials_train_test:
            globals()[paramName] = thisTrials_train_test[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisTrials_train_test in trials_train_test:
        trials_train_test.status = STARTED
        if hasattr(thisTrials_train_test, 'status'):
            thisTrials_train_test.status = STARTED
        currentLoop = trials_train_test
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisTrials_train_test.rgb)
        if thisTrials_train_test != None:
            for paramName in thisTrials_train_test:
                globals()[paramName] = thisTrials_train_test[paramName]
        
        # --- Prepare to start Routine "train_test" ---
        # create an object to store info about Routine train_test
        train_test = data.Routine(
            name='train_test',
            components=[text_test_question, key_resp_test_quest],
        )
        train_test.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        text_test_question.setText(question_test_testt)
        # create starting attributes for key_resp_test_quest
        key_resp_test_quest.keys = []
        key_resp_test_quest.rt = []
        _key_resp_test_quest_allKeys = []
        # store start times for train_test
        train_test.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        train_test.tStart = globalClock.getTime(format='float')
        train_test.status = STARTED
        thisExp.addData('train_test.started', train_test.tStart)
        train_test.maxDuration = None
        # keep track of which components have finished
        train_testComponents = train_test.components
        for thisComponent in train_test.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "train_test" ---
        thisExp.currentRoutine = train_test
        train_test.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrials_train_test, 'status') and thisTrials_train_test.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_test_question* updates
            
            # if text_test_question is starting this frame...
            if text_test_question.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                text_test_question.frameNStart = frameN  # exact frame index
                text_test_question.tStart = t  # local t and not account for scr refresh
                text_test_question.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_test_question, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_test_question.started')
                # update status
                text_test_question.status = STARTED
                text_test_question.setAutoDraw(True)
            
            # if text_test_question is active this frame...
            if text_test_question.status == STARTED:
                # update params
                pass
            
            # *key_resp_test_quest* updates
            waitOnFlip = False
            
            # if key_resp_test_quest is starting this frame...
            if key_resp_test_quest.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                key_resp_test_quest.frameNStart = frameN  # exact frame index
                key_resp_test_quest.tStart = t  # local t and not account for scr refresh
                key_resp_test_quest.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_test_quest, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_test_quest.started')
                # update status
                key_resp_test_quest.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_test_quest.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_test_quest.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_test_quest.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_test_quest.getKeys(keyList=['1','2','3','4'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_test_quest_allKeys.extend(theseKeys)
                if len(_key_resp_test_quest_allKeys):
                    key_resp_test_quest.keys = _key_resp_test_quest_allKeys[-1].name  # just the last key pressed
                    key_resp_test_quest.rt = _key_resp_test_quest_allKeys[-1].rt
                    key_resp_test_quest.duration = _key_resp_test_quest_allKeys[-1].duration
                    # was this correct?
                    if (key_resp_test_quest.keys == str(corr)) or (key_resp_test_quest.keys == corr):
                        key_resp_test_quest.corr = 1
                    else:
                        key_resp_test_quest.corr = 0
                    # a response ends the routine
                    continueRoutine = False
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=train_test,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                train_test.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if train_test.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in train_test.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "train_test" ---
        for thisComponent in train_test.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for train_test
        train_test.tStop = globalClock.getTime(format='float')
        train_test.tStopRefresh = tThisFlipGlobal
        thisExp.addData('train_test.stopped', train_test.tStop)
        # check responses
        if key_resp_test_quest.keys in ['', [], None]:  # No response was made
            key_resp_test_quest.keys = None
            # was no response the correct answer?!
            if str(corr).lower() == 'none':
               key_resp_test_quest.corr = 1;  # correct non-response
            else:
               key_resp_test_quest.corr = 0;  # failed to respond (incorrectly)
        # store data for trials_train_test (TrialHandler)
        trials_train_test.addData('key_resp_test_quest.keys',key_resp_test_quest.keys)
        trials_train_test.addData('key_resp_test_quest.corr', key_resp_test_quest.corr)
        if key_resp_test_quest.keys != None:  # we had a response
            trials_train_test.addData('key_resp_test_quest.rt', key_resp_test_quest.rt)
            trials_train_test.addData('key_resp_test_quest.duration', key_resp_test_quest.duration)
        # the Routine "train_test" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        # mark thisTrials_train_test as finished
        if hasattr(thisTrials_train_test, 'status'):
            thisTrials_train_test.status = FINISHED
        # if awaiting a pause, pause now
        if trials_train_test.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            trials_train_test.status = STARTED
        thisExp.nextEntry()
        
    # completed 1 repeats of 'trials_train_test'
    trials_train_test.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # --- Prepare to start Routine "instr_main" ---
    # create an object to store info about Routine instr_main
    instr_main = data.Routine(
        name='instr_main',
        components=[text_instr_main, key_resp_instr_main],
    )
    instr_main.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_instr_main
    key_resp_instr_main.keys = []
    key_resp_instr_main.rt = []
    _key_resp_instr_main_allKeys = []
    # store start times for instr_main
    instr_main.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    instr_main.tStart = globalClock.getTime(format='float')
    instr_main.status = STARTED
    thisExp.addData('instr_main.started', instr_main.tStart)
    instr_main.maxDuration = None
    # keep track of which components have finished
    instr_mainComponents = instr_main.components
    for thisComponent in instr_main.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "instr_main" ---
    thisExp.currentRoutine = instr_main
    instr_main.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_instr_main* updates
        
        # if text_instr_main is starting this frame...
        if text_instr_main.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_instr_main.frameNStart = frameN  # exact frame index
            text_instr_main.tStart = t  # local t and not account for scr refresh
            text_instr_main.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_instr_main, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_instr_main.started')
            # update status
            text_instr_main.status = STARTED
            text_instr_main.setAutoDraw(True)
        
        # if text_instr_main is active this frame...
        if text_instr_main.status == STARTED:
            # update params
            pass
        
        # *key_resp_instr_main* updates
        waitOnFlip = False
        
        # if key_resp_instr_main is starting this frame...
        if key_resp_instr_main.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_instr_main.frameNStart = frameN  # exact frame index
            key_resp_instr_main.tStart = t  # local t and not account for scr refresh
            key_resp_instr_main.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_instr_main, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_instr_main.started')
            # update status
            key_resp_instr_main.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_instr_main.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_instr_main.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_instr_main.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_instr_main.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_instr_main_allKeys.extend(theseKeys)
            if len(_key_resp_instr_main_allKeys):
                key_resp_instr_main.keys = _key_resp_instr_main_allKeys[-1].name  # just the last key pressed
                key_resp_instr_main.rt = _key_resp_instr_main_allKeys[-1].rt
                key_resp_instr_main.duration = _key_resp_instr_main_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=instr_main,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            instr_main.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if instr_main.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in instr_main.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "instr_main" ---
    for thisComponent in instr_main.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for instr_main
    instr_main.tStop = globalClock.getTime(format='float')
    instr_main.tStopRefresh = tThisFlipGlobal
    thisExp.addData('instr_main.stopped', instr_main.tStop)
    # check responses
    if key_resp_instr_main.keys in ['', [], None]:  # No response was made
        key_resp_instr_main.keys = None
    thisExp.addData('key_resp_instr_main.keys',key_resp_instr_main.keys)
    if key_resp_instr_main.keys != None:  # we had a response
        thisExp.addData('key_resp_instr_main.rt', key_resp_instr_main.rt)
        thisExp.addData('key_resp_instr_main.duration', key_resp_instr_main.duration)
    thisExp.nextEntry()
    # the Routine "instr_main" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # set up handler to look after randomisation of conditions etc
    trials_in_main_task = data.TrialHandler2(
        name='trials_in_main_task',
        nReps=1, 
        method='random', 
        extraInfo=expInfo, 
        originPath=-1, 
        trialList=data.importConditions('main_text_quest.xlsx'), 
        seed=None, 
        isTrials=True, 
    )
    thisExp.addLoop(trials_in_main_task)  # add the loop to the experiment
    thisTrials_in_main_task = trials_in_main_task.trialList[0]  # so we can initialise stimuli with some values
    # abbreviate parameter names if possible (e.g. rgb = thisTrials_in_main_task.rgb)
    if thisTrials_in_main_task != None:
        for paramName in thisTrials_in_main_task:
            globals()[paramName] = thisTrials_in_main_task[paramName]
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    for thisTrials_in_main_task in trials_in_main_task:
        trials_in_main_task.status = STARTED
        if hasattr(thisTrials_in_main_task, 'status'):
            thisTrials_in_main_task.status = STARTED
        currentLoop = trials_in_main_task
        thisExp.timestampOnFlip(win, 'thisRow.t', format=globalClock.format)
        if thisSession is not None:
            # if running in a Session with a Liaison client, send data up to now
            thisSession.sendExperimentData()
        # abbreviate parameter names if possible (e.g. rgb = thisTrials_in_main_task.rgb)
        if thisTrials_in_main_task != None:
            for paramName in thisTrials_in_main_task:
                globals()[paramName] = thisTrials_in_main_task[paramName]
        
        # --- Prepare to start Routine "preinstr" ---
        # create an object to store info about Routine preinstr
        preinstr = data.Routine(
            name='preinstr',
            components=[text_preinstr, key_resp_preinstr],
        )
        preinstr.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # create starting attributes for key_resp_preinstr
        key_resp_preinstr.keys = []
        key_resp_preinstr.rt = []
        _key_resp_preinstr_allKeys = []
        # store start times for preinstr
        preinstr.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        preinstr.tStart = globalClock.getTime(format='float')
        preinstr.status = STARTED
        thisExp.addData('preinstr.started', preinstr.tStart)
        preinstr.maxDuration = None
        # keep track of which components have finished
        preinstrComponents = preinstr.components
        for thisComponent in preinstr.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "preinstr" ---
        thisExp.currentRoutine = preinstr
        preinstr.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrials_in_main_task, 'status') and thisTrials_in_main_task.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_preinstr* updates
            
            # if text_preinstr is starting this frame...
            if text_preinstr.status == NOT_STARTED and tThisFlip >= 0.1-frameTolerance:
                # keep track of start time/frame for later
                text_preinstr.frameNStart = frameN  # exact frame index
                text_preinstr.tStart = t  # local t and not account for scr refresh
                text_preinstr.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_preinstr, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_preinstr.started')
                # update status
                text_preinstr.status = STARTED
                text_preinstr.setAutoDraw(True)
            
            # if text_preinstr is active this frame...
            if text_preinstr.status == STARTED:
                # update params
                pass
            
            # *key_resp_preinstr* updates
            waitOnFlip = False
            
            # if key_resp_preinstr is starting this frame...
            if key_resp_preinstr.status == NOT_STARTED and tThisFlip >= 0.1-frameTolerance:
                # keep track of start time/frame for later
                key_resp_preinstr.frameNStart = frameN  # exact frame index
                key_resp_preinstr.tStart = t  # local t and not account for scr refresh
                key_resp_preinstr.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_preinstr, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_preinstr.started')
                # update status
                key_resp_preinstr.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_preinstr.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_preinstr.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_preinstr.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_preinstr.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_preinstr_allKeys.extend(theseKeys)
                if len(_key_resp_preinstr_allKeys):
                    key_resp_preinstr.keys = _key_resp_preinstr_allKeys[-1].name  # just the last key pressed
                    key_resp_preinstr.rt = _key_resp_preinstr_allKeys[-1].rt
                    key_resp_preinstr.duration = _key_resp_preinstr_allKeys[-1].duration
                    # a response ends the routine
                    continueRoutine = False
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=preinstr,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                preinstr.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if preinstr.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in preinstr.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "preinstr" ---
        for thisComponent in preinstr.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for preinstr
        preinstr.tStop = globalClock.getTime(format='float')
        preinstr.tStopRefresh = tThisFlipGlobal
        thisExp.addData('preinstr.stopped', preinstr.tStop)
        # check responses
        if key_resp_preinstr.keys in ['', [], None]:  # No response was made
            key_resp_preinstr.keys = None
        trials_in_main_task.addData('key_resp_preinstr.keys',key_resp_preinstr.keys)
        if key_resp_preinstr.keys != None:  # we had a response
            trials_in_main_task.addData('key_resp_preinstr.rt', key_resp_preinstr.rt)
            trials_in_main_task.addData('key_resp_preinstr.duration', key_resp_preinstr.duration)
        # the Routine "preinstr" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "main_calibration" ---
        # create an object to store info about Routine main_calibration
        main_calibration = data.Routine(
            name='main_calibration',
            components=[text_3],
        )
        main_calibration.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        # store start times for main_calibration
        main_calibration.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        main_calibration.tStart = globalClock.getTime(format='float')
        main_calibration.status = STARTED
        thisExp.addData('main_calibration.started', main_calibration.tStart)
        main_calibration.maxDuration = None
        # keep track of which components have finished
        main_calibrationComponents = main_calibration.components
        for thisComponent in main_calibration.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "main_calibration" ---
        thisExp.currentRoutine = main_calibration
        main_calibration.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine and routineTimer.getTime() < 1.0:
            # if trial has changed, end Routine now
            if hasattr(thisTrials_in_main_task, 'status') and thisTrials_in_main_task.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_3* updates
            
            # if text_3 is starting this frame...
            if text_3.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_3.frameNStart = frameN  # exact frame index
                text_3.tStart = t  # local t and not account for scr refresh
                text_3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_3.started')
                # update status
                text_3.status = STARTED
                text_3.setAutoDraw(True)
            
            # if text_3 is active this frame...
            if text_3.status == STARTED:
                # update params
                pass
            
            # if text_3 is stopping this frame...
            if text_3.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > text_3.tStartRefresh + 1.0-frameTolerance:
                    # keep track of stop time/frame for later
                    text_3.tStop = t  # not accounting for scr refresh
                    text_3.tStopRefresh = tThisFlipGlobal  # on global time
                    text_3.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'text_3.stopped')
                    # update status
                    text_3.status = FINISHED
                    text_3.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=main_calibration,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                main_calibration.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if main_calibration.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in main_calibration.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "main_calibration" ---
        for thisComponent in main_calibration.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for main_calibration
        main_calibration.tStop = globalClock.getTime(format='float')
        main_calibration.tStopRefresh = tThisFlipGlobal
        thisExp.addData('main_calibration.stopped', main_calibration.tStop)
        # using non-slip timing so subtract the expected duration of this Routine (unless ended on request)
        if main_calibration.maxDurationReached:
            routineTimer.addTime(-main_calibration.maxDuration)
        elif main_calibration.forceEnded:
            routineTimer.reset()
        else:
            routineTimer.addTime(-1.000000)
        
        # --- Prepare to start Routine "reading" ---
        # create an object to store info about Routine reading
        reading = data.Routine(
            name='reading',
            components=[text_main, key_resp_main_stop, image_main],
        )
        reading.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        text_main.setText(text)
        # create starting attributes for key_resp_main_stop
        key_resp_main_stop.keys = []
        key_resp_main_stop.rt = []
        _key_resp_main_stop_allKeys = []
        image_main.setImage(imageperif)
        # store start times for reading
        reading.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        reading.tStart = globalClock.getTime(format='float')
        reading.status = STARTED
        thisExp.addData('reading.started', reading.tStart)
        reading.maxDuration = None
        # keep track of which components have finished
        readingComponents = reading.components
        for thisComponent in reading.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "reading" ---
        thisExp.currentRoutine = reading
        reading.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrials_in_main_task, 'status') and thisTrials_in_main_task.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_main* updates
            
            # if text_main is starting this frame...
            if text_main.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
                # keep track of start time/frame for later
                text_main.frameNStart = frameN  # exact frame index
                text_main.tStart = t  # local t and not account for scr refresh
                text_main.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_main, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_main.started')
                # update status
                text_main.status = STARTED
                text_main.setAutoDraw(True)
            
            # if text_main is active this frame...
            if text_main.status == STARTED:
                # update params
                pass
            
            # if text_main is stopping this frame...
            if text_main.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > text_main.tStartRefresh + 90.0-frameTolerance:
                    # keep track of stop time/frame for later
                    text_main.tStop = t  # not accounting for scr refresh
                    text_main.tStopRefresh = tThisFlipGlobal  # on global time
                    text_main.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'text_main.stopped')
                    # update status
                    text_main.status = FINISHED
                    text_main.setAutoDraw(False)
            
            # *key_resp_main_stop* updates
            waitOnFlip = False
            
            # if key_resp_main_stop is starting this frame...
            if key_resp_main_stop.status == NOT_STARTED and tThisFlip >= 5.0-frameTolerance:
                # keep track of start time/frame for later
                key_resp_main_stop.frameNStart = frameN  # exact frame index
                key_resp_main_stop.tStart = t  # local t and not account for scr refresh
                key_resp_main_stop.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_main_stop, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_main_stop.started')
                # update status
                key_resp_main_stop.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_main_stop.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_main_stop.clearEvents, eventType='keyboard')  # clear events on next screen flip
            
            # if key_resp_main_stop is stopping this frame...
            if key_resp_main_stop.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > key_resp_main_stop.tStartRefresh + 85.0-frameTolerance:
                    # keep track of stop time/frame for later
                    key_resp_main_stop.tStop = t  # not accounting for scr refresh
                    key_resp_main_stop.tStopRefresh = tThisFlipGlobal  # on global time
                    key_resp_main_stop.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'key_resp_main_stop.stopped')
                    # update status
                    key_resp_main_stop.status = FINISHED
                    key_resp_main_stop.status = FINISHED
            if key_resp_main_stop.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_main_stop.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_main_stop_allKeys.extend(theseKeys)
                if len(_key_resp_main_stop_allKeys):
                    key_resp_main_stop.keys = _key_resp_main_stop_allKeys[-1].name  # just the last key pressed
                    key_resp_main_stop.rt = _key_resp_main_stop_allKeys[-1].rt
                    key_resp_main_stop.duration = _key_resp_main_stop_allKeys[-1].duration
                    # a response ends the routine
                    continueRoutine = False
            
            # *image_main* updates
            
            # if image_main is starting this frame...
            if image_main.status == NOT_STARTED and tThisFlip >= time_imagge-frameTolerance:
                # keep track of start time/frame for later
                image_main.frameNStart = frameN  # exact frame index
                image_main.tStart = t  # local t and not account for scr refresh
                image_main.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(image_main, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'image_main.started')
                # update status
                image_main.status = STARTED
                image_main.setAutoDraw(True)
            
            # if image_main is active this frame...
            if image_main.status == STARTED:
                # update params
                pass
            
            # if image_main is stopping this frame...
            if image_main.status == STARTED:
                # is it time to stop? (based on global clock, using actual start)
                if tThisFlipGlobal > image_main.tStartRefresh + 90.0-frameTolerance:
                    # keep track of stop time/frame for later
                    image_main.tStop = t  # not accounting for scr refresh
                    image_main.tStopRefresh = tThisFlipGlobal  # on global time
                    image_main.frameNStop = frameN  # exact frame index
                    # add timestamp to datafile
                    thisExp.timestampOnFlip(win, 'image_main.stopped')
                    # update status
                    image_main.status = FINISHED
                    image_main.setAutoDraw(False)
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=reading,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                reading.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if reading.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in reading.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "reading" ---
        for thisComponent in reading.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for reading
        reading.tStop = globalClock.getTime(format='float')
        reading.tStopRefresh = tThisFlipGlobal
        thisExp.addData('reading.stopped', reading.tStop)
        # check responses
        if key_resp_main_stop.keys in ['', [], None]:  # No response was made
            key_resp_main_stop.keys = None
        trials_in_main_task.addData('key_resp_main_stop.keys',key_resp_main_stop.keys)
        if key_resp_main_stop.keys != None:  # we had a response
            trials_in_main_task.addData('key_resp_main_stop.rt', key_resp_main_stop.rt)
            trials_in_main_task.addData('key_resp_main_stop.duration', key_resp_main_stop.duration)
        # the Routine "reading" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "test" ---
        # create an object to store info about Routine test
        test = data.Routine(
            name='test',
            components=[text_questions_mainpart, key_resp_questions_main],
        )
        test.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        text_questions_mainpart.setText(questions_test_main1)
        # create starting attributes for key_resp_questions_main
        key_resp_questions_main.keys = []
        key_resp_questions_main.rt = []
        _key_resp_questions_main_allKeys = []
        # store start times for test
        test.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        test.tStart = globalClock.getTime(format='float')
        test.status = STARTED
        thisExp.addData('test.started', test.tStart)
        test.maxDuration = None
        # keep track of which components have finished
        testComponents = test.components
        for thisComponent in test.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "test" ---
        thisExp.currentRoutine = test
        test.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrials_in_main_task, 'status') and thisTrials_in_main_task.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_questions_mainpart* updates
            
            # if text_questions_mainpart is starting this frame...
            if text_questions_mainpart.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                text_questions_mainpart.frameNStart = frameN  # exact frame index
                text_questions_mainpart.tStart = t  # local t and not account for scr refresh
                text_questions_mainpart.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_questions_mainpart, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_questions_mainpart.started')
                # update status
                text_questions_mainpart.status = STARTED
                text_questions_mainpart.setAutoDraw(True)
            
            # if text_questions_mainpart is active this frame...
            if text_questions_mainpart.status == STARTED:
                # update params
                pass
            
            # *key_resp_questions_main* updates
            waitOnFlip = False
            
            # if key_resp_questions_main is starting this frame...
            if key_resp_questions_main.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                key_resp_questions_main.frameNStart = frameN  # exact frame index
                key_resp_questions_main.tStart = t  # local t and not account for scr refresh
                key_resp_questions_main.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_questions_main, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_questions_main.started')
                # update status
                key_resp_questions_main.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_questions_main.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_questions_main.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_questions_main.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_questions_main.getKeys(keyList=['1','2','3','4'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_questions_main_allKeys.extend(theseKeys)
                if len(_key_resp_questions_main_allKeys):
                    key_resp_questions_main.keys = _key_resp_questions_main_allKeys[-1].name  # just the last key pressed
                    key_resp_questions_main.rt = _key_resp_questions_main_allKeys[-1].rt
                    key_resp_questions_main.duration = _key_resp_questions_main_allKeys[-1].duration
                    # was this correct?
                    if (key_resp_questions_main.keys == str(corr1)) or (key_resp_questions_main.keys == corr1):
                        key_resp_questions_main.corr = 1
                    else:
                        key_resp_questions_main.corr = 0
                    # a response ends the routine
                    continueRoutine = False
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=test,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                test.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if test.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in test.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "test" ---
        for thisComponent in test.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for test
        test.tStop = globalClock.getTime(format='float')
        test.tStopRefresh = tThisFlipGlobal
        thisExp.addData('test.stopped', test.tStop)
        # check responses
        if key_resp_questions_main.keys in ['', [], None]:  # No response was made
            key_resp_questions_main.keys = None
            # was no response the correct answer?!
            if str(corr1).lower() == 'none':
               key_resp_questions_main.corr = 1;  # correct non-response
            else:
               key_resp_questions_main.corr = 0;  # failed to respond (incorrectly)
        # store data for trials_in_main_task (TrialHandler)
        trials_in_main_task.addData('key_resp_questions_main.keys',key_resp_questions_main.keys)
        trials_in_main_task.addData('key_resp_questions_main.corr', key_resp_questions_main.corr)
        if key_resp_questions_main.keys != None:  # we had a response
            trials_in_main_task.addData('key_resp_questions_main.rt', key_resp_questions_main.rt)
            trials_in_main_task.addData('key_resp_questions_main.duration', key_resp_questions_main.duration)
        # the Routine "test" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "test2" ---
        # create an object to store info about Routine test2
        test2 = data.Routine(
            name='test2',
            components=[text_questions_mainpart_2, key_resp_questions_main_2],
        )
        test2.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        text_questions_mainpart_2.setText(questions_test_main2)
        # create starting attributes for key_resp_questions_main_2
        key_resp_questions_main_2.keys = []
        key_resp_questions_main_2.rt = []
        _key_resp_questions_main_2_allKeys = []
        # store start times for test2
        test2.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        test2.tStart = globalClock.getTime(format='float')
        test2.status = STARTED
        thisExp.addData('test2.started', test2.tStart)
        test2.maxDuration = None
        # keep track of which components have finished
        test2Components = test2.components
        for thisComponent in test2.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "test2" ---
        thisExp.currentRoutine = test2
        test2.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrials_in_main_task, 'status') and thisTrials_in_main_task.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_questions_mainpart_2* updates
            
            # if text_questions_mainpart_2 is starting this frame...
            if text_questions_mainpart_2.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                text_questions_mainpart_2.frameNStart = frameN  # exact frame index
                text_questions_mainpart_2.tStart = t  # local t and not account for scr refresh
                text_questions_mainpart_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_questions_mainpart_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_questions_mainpart_2.started')
                # update status
                text_questions_mainpart_2.status = STARTED
                text_questions_mainpart_2.setAutoDraw(True)
            
            # if text_questions_mainpart_2 is active this frame...
            if text_questions_mainpart_2.status == STARTED:
                # update params
                pass
            
            # *key_resp_questions_main_2* updates
            waitOnFlip = False
            
            # if key_resp_questions_main_2 is starting this frame...
            if key_resp_questions_main_2.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                key_resp_questions_main_2.frameNStart = frameN  # exact frame index
                key_resp_questions_main_2.tStart = t  # local t and not account for scr refresh
                key_resp_questions_main_2.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_questions_main_2, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_questions_main_2.started')
                # update status
                key_resp_questions_main_2.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_questions_main_2.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_questions_main_2.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_questions_main_2.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_questions_main_2.getKeys(keyList=['1','2','3','4'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_questions_main_2_allKeys.extend(theseKeys)
                if len(_key_resp_questions_main_2_allKeys):
                    key_resp_questions_main_2.keys = _key_resp_questions_main_2_allKeys[-1].name  # just the last key pressed
                    key_resp_questions_main_2.rt = _key_resp_questions_main_2_allKeys[-1].rt
                    key_resp_questions_main_2.duration = _key_resp_questions_main_2_allKeys[-1].duration
                    # was this correct?
                    if (key_resp_questions_main_2.keys == str(corr2)) or (key_resp_questions_main_2.keys == corr2):
                        key_resp_questions_main_2.corr = 1
                    else:
                        key_resp_questions_main_2.corr = 0
                    # a response ends the routine
                    continueRoutine = False
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=test2,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                test2.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if test2.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in test2.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "test2" ---
        for thisComponent in test2.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for test2
        test2.tStop = globalClock.getTime(format='float')
        test2.tStopRefresh = tThisFlipGlobal
        thisExp.addData('test2.stopped', test2.tStop)
        # check responses
        if key_resp_questions_main_2.keys in ['', [], None]:  # No response was made
            key_resp_questions_main_2.keys = None
            # was no response the correct answer?!
            if str(corr2).lower() == 'none':
               key_resp_questions_main_2.corr = 1;  # correct non-response
            else:
               key_resp_questions_main_2.corr = 0;  # failed to respond (incorrectly)
        # store data for trials_in_main_task (TrialHandler)
        trials_in_main_task.addData('key_resp_questions_main_2.keys',key_resp_questions_main_2.keys)
        trials_in_main_task.addData('key_resp_questions_main_2.corr', key_resp_questions_main_2.corr)
        if key_resp_questions_main_2.keys != None:  # we had a response
            trials_in_main_task.addData('key_resp_questions_main_2.rt', key_resp_questions_main_2.rt)
            trials_in_main_task.addData('key_resp_questions_main_2.duration', key_resp_questions_main_2.duration)
        # the Routine "test2" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "test3" ---
        # create an object to store info about Routine test3
        test3 = data.Routine(
            name='test3',
            components=[text_questions_mainpart_3, key_resp_questions_main_3],
        )
        test3.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        text_questions_mainpart_3.setText(questions_test_main3)
        # create starting attributes for key_resp_questions_main_3
        key_resp_questions_main_3.keys = []
        key_resp_questions_main_3.rt = []
        _key_resp_questions_main_3_allKeys = []
        # store start times for test3
        test3.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        test3.tStart = globalClock.getTime(format='float')
        test3.status = STARTED
        thisExp.addData('test3.started', test3.tStart)
        test3.maxDuration = None
        # keep track of which components have finished
        test3Components = test3.components
        for thisComponent in test3.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "test3" ---
        thisExp.currentRoutine = test3
        test3.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrials_in_main_task, 'status') and thisTrials_in_main_task.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_questions_mainpart_3* updates
            
            # if text_questions_mainpart_3 is starting this frame...
            if text_questions_mainpart_3.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                text_questions_mainpart_3.frameNStart = frameN  # exact frame index
                text_questions_mainpart_3.tStart = t  # local t and not account for scr refresh
                text_questions_mainpart_3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_questions_mainpart_3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_questions_mainpart_3.started')
                # update status
                text_questions_mainpart_3.status = STARTED
                text_questions_mainpart_3.setAutoDraw(True)
            
            # if text_questions_mainpart_3 is active this frame...
            if text_questions_mainpart_3.status == STARTED:
                # update params
                pass
            
            # *key_resp_questions_main_3* updates
            waitOnFlip = False
            
            # if key_resp_questions_main_3 is starting this frame...
            if key_resp_questions_main_3.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                key_resp_questions_main_3.frameNStart = frameN  # exact frame index
                key_resp_questions_main_3.tStart = t  # local t and not account for scr refresh
                key_resp_questions_main_3.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_questions_main_3, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_questions_main_3.started')
                # update status
                key_resp_questions_main_3.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_questions_main_3.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_questions_main_3.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_questions_main_3.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_questions_main_3.getKeys(keyList=['1','2','3','4'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_questions_main_3_allKeys.extend(theseKeys)
                if len(_key_resp_questions_main_3_allKeys):
                    key_resp_questions_main_3.keys = _key_resp_questions_main_3_allKeys[-1].name  # just the last key pressed
                    key_resp_questions_main_3.rt = _key_resp_questions_main_3_allKeys[-1].rt
                    key_resp_questions_main_3.duration = _key_resp_questions_main_3_allKeys[-1].duration
                    # was this correct?
                    if (key_resp_questions_main_3.keys == str(corr3)) or (key_resp_questions_main_3.keys == corr3):
                        key_resp_questions_main_3.corr = 1
                    else:
                        key_resp_questions_main_3.corr = 0
                    # a response ends the routine
                    continueRoutine = False
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=test3,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                test3.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if test3.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in test3.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "test3" ---
        for thisComponent in test3.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for test3
        test3.tStop = globalClock.getTime(format='float')
        test3.tStopRefresh = tThisFlipGlobal
        thisExp.addData('test3.stopped', test3.tStop)
        # check responses
        if key_resp_questions_main_3.keys in ['', [], None]:  # No response was made
            key_resp_questions_main_3.keys = None
            # was no response the correct answer?!
            if str(corr3).lower() == 'none':
               key_resp_questions_main_3.corr = 1;  # correct non-response
            else:
               key_resp_questions_main_3.corr = 0;  # failed to respond (incorrectly)
        # store data for trials_in_main_task (TrialHandler)
        trials_in_main_task.addData('key_resp_questions_main_3.keys',key_resp_questions_main_3.keys)
        trials_in_main_task.addData('key_resp_questions_main_3.corr', key_resp_questions_main_3.corr)
        if key_resp_questions_main_3.keys != None:  # we had a response
            trials_in_main_task.addData('key_resp_questions_main_3.rt', key_resp_questions_main_3.rt)
            trials_in_main_task.addData('key_resp_questions_main_3.duration', key_resp_questions_main_3.duration)
        # the Routine "test3" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "test4" ---
        # create an object to store info about Routine test4
        test4 = data.Routine(
            name='test4',
            components=[text_questions_mainpart_4, key_resp_questions_main_4],
        )
        test4.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        text_questions_mainpart_4.setText(questions_test_main4)
        # create starting attributes for key_resp_questions_main_4
        key_resp_questions_main_4.keys = []
        key_resp_questions_main_4.rt = []
        _key_resp_questions_main_4_allKeys = []
        # store start times for test4
        test4.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        test4.tStart = globalClock.getTime(format='float')
        test4.status = STARTED
        thisExp.addData('test4.started', test4.tStart)
        test4.maxDuration = None
        # keep track of which components have finished
        test4Components = test4.components
        for thisComponent in test4.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "test4" ---
        thisExp.currentRoutine = test4
        test4.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrials_in_main_task, 'status') and thisTrials_in_main_task.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_questions_mainpart_4* updates
            
            # if text_questions_mainpart_4 is starting this frame...
            if text_questions_mainpart_4.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                text_questions_mainpart_4.frameNStart = frameN  # exact frame index
                text_questions_mainpart_4.tStart = t  # local t and not account for scr refresh
                text_questions_mainpart_4.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_questions_mainpart_4, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_questions_mainpart_4.started')
                # update status
                text_questions_mainpart_4.status = STARTED
                text_questions_mainpart_4.setAutoDraw(True)
            
            # if text_questions_mainpart_4 is active this frame...
            if text_questions_mainpart_4.status == STARTED:
                # update params
                pass
            
            # *key_resp_questions_main_4* updates
            waitOnFlip = False
            
            # if key_resp_questions_main_4 is starting this frame...
            if key_resp_questions_main_4.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                key_resp_questions_main_4.frameNStart = frameN  # exact frame index
                key_resp_questions_main_4.tStart = t  # local t and not account for scr refresh
                key_resp_questions_main_4.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_questions_main_4, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_questions_main_4.started')
                # update status
                key_resp_questions_main_4.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_questions_main_4.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_questions_main_4.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_questions_main_4.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_questions_main_4.getKeys(keyList=['1','2','3','4'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_questions_main_4_allKeys.extend(theseKeys)
                if len(_key_resp_questions_main_4_allKeys):
                    key_resp_questions_main_4.keys = _key_resp_questions_main_4_allKeys[-1].name  # just the last key pressed
                    key_resp_questions_main_4.rt = _key_resp_questions_main_4_allKeys[-1].rt
                    key_resp_questions_main_4.duration = _key_resp_questions_main_4_allKeys[-1].duration
                    # was this correct?
                    if (key_resp_questions_main_4.keys == str(corr4)) or (key_resp_questions_main_4.keys == corr4):
                        key_resp_questions_main_4.corr = 1
                    else:
                        key_resp_questions_main_4.corr = 0
                    # a response ends the routine
                    continueRoutine = False
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=test4,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                test4.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if test4.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in test4.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "test4" ---
        for thisComponent in test4.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for test4
        test4.tStop = globalClock.getTime(format='float')
        test4.tStopRefresh = tThisFlipGlobal
        thisExp.addData('test4.stopped', test4.tStop)
        # check responses
        if key_resp_questions_main_4.keys in ['', [], None]:  # No response was made
            key_resp_questions_main_4.keys = None
            # was no response the correct answer?!
            if str(corr4).lower() == 'none':
               key_resp_questions_main_4.corr = 1;  # correct non-response
            else:
               key_resp_questions_main_4.corr = 0;  # failed to respond (incorrectly)
        # store data for trials_in_main_task (TrialHandler)
        trials_in_main_task.addData('key_resp_questions_main_4.keys',key_resp_questions_main_4.keys)
        trials_in_main_task.addData('key_resp_questions_main_4.corr', key_resp_questions_main_4.corr)
        if key_resp_questions_main_4.keys != None:  # we had a response
            trials_in_main_task.addData('key_resp_questions_main_4.rt', key_resp_questions_main_4.rt)
            trials_in_main_task.addData('key_resp_questions_main_4.duration', key_resp_questions_main_4.duration)
        # the Routine "test4" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        
        # --- Prepare to start Routine "test5" ---
        # create an object to store info about Routine test5
        test5 = data.Routine(
            name='test5',
            components=[text_questions_mainpart_5, key_resp_questions_main_5],
        )
        test5.status = NOT_STARTED
        continueRoutine = True
        # update component parameters for each repeat
        text_questions_mainpart_5.setText(questions_test_main5)
        # create starting attributes for key_resp_questions_main_5
        key_resp_questions_main_5.keys = []
        key_resp_questions_main_5.rt = []
        _key_resp_questions_main_5_allKeys = []
        # store start times for test5
        test5.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
        test5.tStart = globalClock.getTime(format='float')
        test5.status = STARTED
        thisExp.addData('test5.started', test5.tStart)
        test5.maxDuration = None
        # keep track of which components have finished
        test5Components = test5.components
        for thisComponent in test5.components:
            thisComponent.tStart = None
            thisComponent.tStop = None
            thisComponent.tStartRefresh = None
            thisComponent.tStopRefresh = None
            if hasattr(thisComponent, 'status'):
                thisComponent.status = NOT_STARTED
        # reset timers
        t = 0
        _timeToFirstFrame = win.getFutureFlipTime(clock="now")
        frameN = -1
        
        # --- Run Routine "test5" ---
        thisExp.currentRoutine = test5
        test5.forceEnded = routineForceEnded = not continueRoutine
        while continueRoutine:
            # if trial has changed, end Routine now
            if hasattr(thisTrials_in_main_task, 'status') and thisTrials_in_main_task.status == STOPPING:
                continueRoutine = False
            # get current time
            t = routineTimer.getTime()
            tThisFlip = win.getFutureFlipTime(clock=routineTimer)
            tThisFlipGlobal = win.getFutureFlipTime(clock=None)
            frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
            # update/draw components on each frame
            
            # *text_questions_mainpart_5* updates
            
            # if text_questions_mainpart_5 is starting this frame...
            if text_questions_mainpart_5.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                text_questions_mainpart_5.frameNStart = frameN  # exact frame index
                text_questions_mainpart_5.tStart = t  # local t and not account for scr refresh
                text_questions_mainpart_5.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(text_questions_mainpart_5, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'text_questions_mainpart_5.started')
                # update status
                text_questions_mainpart_5.status = STARTED
                text_questions_mainpart_5.setAutoDraw(True)
            
            # if text_questions_mainpart_5 is active this frame...
            if text_questions_mainpart_5.status == STARTED:
                # update params
                pass
            
            # *key_resp_questions_main_5* updates
            waitOnFlip = False
            
            # if key_resp_questions_main_5 is starting this frame...
            if key_resp_questions_main_5.status == NOT_STARTED and tThisFlip >= 0.3-frameTolerance:
                # keep track of start time/frame for later
                key_resp_questions_main_5.frameNStart = frameN  # exact frame index
                key_resp_questions_main_5.tStart = t  # local t and not account for scr refresh
                key_resp_questions_main_5.tStartRefresh = tThisFlipGlobal  # on global time
                win.timeOnFlip(key_resp_questions_main_5, 'tStartRefresh')  # time at next scr refresh
                # add timestamp to datafile
                thisExp.timestampOnFlip(win, 'key_resp_questions_main_5.started')
                # update status
                key_resp_questions_main_5.status = STARTED
                # keyboard checking is just starting
                waitOnFlip = True
                win.callOnFlip(key_resp_questions_main_5.clock.reset)  # t=0 on next screen flip
                win.callOnFlip(key_resp_questions_main_5.clearEvents, eventType='keyboard')  # clear events on next screen flip
            if key_resp_questions_main_5.status == STARTED and not waitOnFlip:
                theseKeys = key_resp_questions_main_5.getKeys(keyList=['1','2','3','4'], ignoreKeys=["escape"], waitRelease=False)
                _key_resp_questions_main_5_allKeys.extend(theseKeys)
                if len(_key_resp_questions_main_5_allKeys):
                    key_resp_questions_main_5.keys = _key_resp_questions_main_5_allKeys[-1].name  # just the last key pressed
                    key_resp_questions_main_5.rt = _key_resp_questions_main_5_allKeys[-1].rt
                    key_resp_questions_main_5.duration = _key_resp_questions_main_5_allKeys[-1].duration
                    # was this correct?
                    if (key_resp_questions_main_5.keys == str(corr5)) or (key_resp_questions_main_5.keys == corr5):
                        key_resp_questions_main_5.corr = 1
                    else:
                        key_resp_questions_main_5.corr = 0
                    # a response ends the routine
                    continueRoutine = False
            
            # check for quit (typically the Esc key)
            if defaultKeyboard.getKeys(keyList=["escape"]):
                thisExp.status = FINISHED
            if thisExp.status == FINISHED or endExpNow:
                endExperiment(thisExp, win=win)
                return
            # pause experiment here if requested
            if thisExp.status == PAUSED:
                pauseExperiment(
                    thisExp=thisExp, 
                    win=win, 
                    timers=[routineTimer, globalClock], 
                    currentRoutine=test5,
                )
                # skip the frame we paused on
                continue
            
            # has a Component requested the Routine to end?
            if not continueRoutine:
                test5.forceEnded = routineForceEnded = True
            # has the Routine been forcibly ended?
            if test5.forceEnded or routineForceEnded:
                break
            # has every Component finished?
            continueRoutine = False
            for thisComponent in test5.components:
                if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                    continueRoutine = True
                    break  # at least one component has not yet finished
            
            # refresh the screen
            if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
                win.flip()
        
        # --- Ending Routine "test5" ---
        for thisComponent in test5.components:
            if hasattr(thisComponent, "setAutoDraw"):
                thisComponent.setAutoDraw(False)
        # store stop times for test5
        test5.tStop = globalClock.getTime(format='float')
        test5.tStopRefresh = tThisFlipGlobal
        thisExp.addData('test5.stopped', test5.tStop)
        # check responses
        if key_resp_questions_main_5.keys in ['', [], None]:  # No response was made
            key_resp_questions_main_5.keys = None
            # was no response the correct answer?!
            if str(corr5).lower() == 'none':
               key_resp_questions_main_5.corr = 1;  # correct non-response
            else:
               key_resp_questions_main_5.corr = 0;  # failed to respond (incorrectly)
        # store data for trials_in_main_task (TrialHandler)
        trials_in_main_task.addData('key_resp_questions_main_5.keys',key_resp_questions_main_5.keys)
        trials_in_main_task.addData('key_resp_questions_main_5.corr', key_resp_questions_main_5.corr)
        if key_resp_questions_main_5.keys != None:  # we had a response
            trials_in_main_task.addData('key_resp_questions_main_5.rt', key_resp_questions_main_5.rt)
            trials_in_main_task.addData('key_resp_questions_main_5.duration', key_resp_questions_main_5.duration)
        # the Routine "test5" was not non-slip safe, so reset the non-slip timer
        routineTimer.reset()
        # mark thisTrials_in_main_task as finished
        if hasattr(thisTrials_in_main_task, 'status'):
            thisTrials_in_main_task.status = FINISHED
        # if awaiting a pause, pause now
        if trials_in_main_task.status == PAUSED:
            thisExp.status = PAUSED
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[globalClock], 
            )
            # once done pausing, restore running status
            trials_in_main_task.status = STARTED
        thisExp.nextEntry()
        
    # completed 1 repeats of 'trials_in_main_task'
    trials_in_main_task.status = FINISHED
    
    if thisSession is not None:
        # if running in a Session with a Liaison client, send data up to now
        thisSession.sendExperimentData()
    
    # --- Prepare to start Routine "end" ---
    # create an object to store info about Routine end
    end = data.Routine(
        name='end',
        components=[text_final, key_resp_final],
    )
    end.status = NOT_STARTED
    continueRoutine = True
    # update component parameters for each repeat
    # create starting attributes for key_resp_final
    key_resp_final.keys = []
    key_resp_final.rt = []
    _key_resp_final_allKeys = []
    # store start times for end
    end.tStartRefresh = win.getFutureFlipTime(clock=globalClock)
    end.tStart = globalClock.getTime(format='float')
    end.status = STARTED
    thisExp.addData('end.started', end.tStart)
    end.maxDuration = None
    # keep track of which components have finished
    endComponents = end.components
    for thisComponent in end.components:
        thisComponent.tStart = None
        thisComponent.tStop = None
        thisComponent.tStartRefresh = None
        thisComponent.tStopRefresh = None
        if hasattr(thisComponent, 'status'):
            thisComponent.status = NOT_STARTED
    # reset timers
    t = 0
    _timeToFirstFrame = win.getFutureFlipTime(clock="now")
    frameN = -1
    
    # --- Run Routine "end" ---
    thisExp.currentRoutine = end
    end.forceEnded = routineForceEnded = not continueRoutine
    while continueRoutine:
        # get current time
        t = routineTimer.getTime()
        tThisFlip = win.getFutureFlipTime(clock=routineTimer)
        tThisFlipGlobal = win.getFutureFlipTime(clock=None)
        frameN = frameN + 1  # number of completed frames (so 0 is the first frame)
        # update/draw components on each frame
        
        # *text_final* updates
        
        # if text_final is starting this frame...
        if text_final.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            text_final.frameNStart = frameN  # exact frame index
            text_final.tStart = t  # local t and not account for scr refresh
            text_final.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(text_final, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'text_final.started')
            # update status
            text_final.status = STARTED
            text_final.setAutoDraw(True)
        
        # if text_final is active this frame...
        if text_final.status == STARTED:
            # update params
            pass
        
        # *key_resp_final* updates
        waitOnFlip = False
        
        # if key_resp_final is starting this frame...
        if key_resp_final.status == NOT_STARTED and tThisFlip >= 0.0-frameTolerance:
            # keep track of start time/frame for later
            key_resp_final.frameNStart = frameN  # exact frame index
            key_resp_final.tStart = t  # local t and not account for scr refresh
            key_resp_final.tStartRefresh = tThisFlipGlobal  # on global time
            win.timeOnFlip(key_resp_final, 'tStartRefresh')  # time at next scr refresh
            # add timestamp to datafile
            thisExp.timestampOnFlip(win, 'key_resp_final.started')
            # update status
            key_resp_final.status = STARTED
            # keyboard checking is just starting
            waitOnFlip = True
            win.callOnFlip(key_resp_final.clock.reset)  # t=0 on next screen flip
            win.callOnFlip(key_resp_final.clearEvents, eventType='keyboard')  # clear events on next screen flip
        if key_resp_final.status == STARTED and not waitOnFlip:
            theseKeys = key_resp_final.getKeys(keyList=['space'], ignoreKeys=["escape"], waitRelease=False)
            _key_resp_final_allKeys.extend(theseKeys)
            if len(_key_resp_final_allKeys):
                key_resp_final.keys = _key_resp_final_allKeys[-1].name  # just the last key pressed
                key_resp_final.rt = _key_resp_final_allKeys[-1].rt
                key_resp_final.duration = _key_resp_final_allKeys[-1].duration
                # a response ends the routine
                continueRoutine = False
        
        # check for quit (typically the Esc key)
        if defaultKeyboard.getKeys(keyList=["escape"]):
            thisExp.status = FINISHED
        if thisExp.status == FINISHED or endExpNow:
            endExperiment(thisExp, win=win)
            return
        # pause experiment here if requested
        if thisExp.status == PAUSED:
            pauseExperiment(
                thisExp=thisExp, 
                win=win, 
                timers=[routineTimer, globalClock], 
                currentRoutine=end,
            )
            # skip the frame we paused on
            continue
        
        # has a Component requested the Routine to end?
        if not continueRoutine:
            end.forceEnded = routineForceEnded = True
        # has the Routine been forcibly ended?
        if end.forceEnded or routineForceEnded:
            break
        # has every Component finished?
        continueRoutine = False
        for thisComponent in end.components:
            if hasattr(thisComponent, "status") and thisComponent.status != FINISHED:
                continueRoutine = True
                break  # at least one component has not yet finished
        
        # refresh the screen
        if continueRoutine:  # don't flip if this routine is over or we'll get a blank screen
            win.flip()
    
    # --- Ending Routine "end" ---
    for thisComponent in end.components:
        if hasattr(thisComponent, "setAutoDraw"):
            thisComponent.setAutoDraw(False)
    # store stop times for end
    end.tStop = globalClock.getTime(format='float')
    end.tStopRefresh = tThisFlipGlobal
    thisExp.addData('end.stopped', end.tStop)
    # check responses
    if key_resp_final.keys in ['', [], None]:  # No response was made
        key_resp_final.keys = None
    thisExp.addData('key_resp_final.keys',key_resp_final.keys)
    if key_resp_final.keys != None:  # we had a response
        thisExp.addData('key_resp_final.rt', key_resp_final.rt)
        thisExp.addData('key_resp_final.duration', key_resp_final.duration)
    thisExp.nextEntry()
    # the Routine "end" was not non-slip safe, so reset the non-slip timer
    routineTimer.reset()
    
    # mark experiment as finished
    endExperiment(thisExp, win=win)


def saveData(thisExp):
    """
    Save data from this experiment
    
    Parameters
    ==========
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    """
    filename = thisExp.dataFileName
    # these shouldn't be strictly necessary (should auto-save)
    thisExp.saveAsWideText(filename + '.csv', delim='auto')
    thisExp.saveAsPickle(filename)


def endExperiment(thisExp, win=None):
    """
    End this experiment, performing final shut down operations.
    
    This function does NOT close the window or end the Python process - use `quit` for this.
    
    Parameters
    ==========
    thisExp : psychopy.data.ExperimentHandler
        Handler object for this experiment, contains the data to save and information about 
        where to save it to.
    win : psychopy.visual.Window
        Window for this experiment.
    """
    # stop any playback components
    if thisExp.currentRoutine is not None:
        for comp in thisExp.currentRoutine.getPlaybackComponents():
            comp.stop()
    if win is not None:
        # remove autodraw from all current components
        win.clearAutoDraw()
        # Flip one final time so any remaining win.callOnFlip() 
        # and win.timeOnFlip() tasks get executed
        win.flip()
    # return console logger level to WARNING
    logging.console.setLevel(logging.WARNING)
    # mark experiment handler as finished
    thisExp.status = FINISHED
    # run any 'at exit' functions
    for fcn in runAtExit:
        fcn()
    logging.flush()


def quit(thisExp, win=None, thisSession=None):
    """
    Fully quit, closing the window and ending the Python process.
    
    Parameters
    ==========
    win : psychopy.visual.Window
        Window to close.
    thisSession : psychopy.session.Session or None
        Handle of the Session object this experiment is being run from, if any.
    """
    thisExp.abort()  # or data files will save again on exit
    # make sure everything is closed down
    if win is not None:
        # Flip one final time so any remaining win.callOnFlip() 
        # and win.timeOnFlip() tasks get executed before quitting
        win.flip()
        win.close()
    logging.flush()
    if thisSession is not None:
        thisSession.stop()
    # terminate Python process
    core.quit()


# if running this experiment as a script...
if __name__ == '__main__':
    # call all functions in order
    expInfo = showExpInfoDlg(expInfo=expInfo)
    thisExp = setupData(expInfo=expInfo)
    logFile = setupLogging(filename=thisExp.dataFileName)
    win = setupWindow(expInfo=expInfo)
    setupDevices(expInfo=expInfo, thisExp=thisExp, win=win)
    run(
        expInfo=expInfo, 
        thisExp=thisExp, 
        win=win,
        globalClock='float'
    )
    saveData(thisExp=thisExp)
    quit(thisExp=thisExp, win=win)
