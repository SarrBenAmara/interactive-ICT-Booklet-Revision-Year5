/* Exercise pages – Year 5 ICT Revision Booklet (Mrs Sarra Ben Amara) */
window.BOOK = (() => {
const sh = (l, t, m) => `<div class="sh" data-m="${m}"><b>${l}</b><span>${t}</span><em>${m} mark${m > 1 ? 's' : ''}</em></div>`;
const esc = s => s.replace(/"/g, '&quot;');
const bl = (a, w, acc) => `<span class="bl" contenteditable spellcheck="false" autocapitalize="off" data-a="${esc(a)}"${acc ? ` data-acc="${esc(acc)}"` : ''}${w ? ` style="min-width:${w}px"` : ''}></span>`;
const opts = (arr) => `<span class="opts">${arr.map(o => o.startsWith('*') ? `<span class="opt" data-ok>${o.slice(1)}</span>` : `<span class="opt">${o}</span>`).join('')}</span>`;
const q = (n, t, rest = '') => `<div class="q"><span class="n">${n}</span><div>${t}${rest}</div></div>`;
const bank = (w) => `<div class="bank"><span>Word bank</span>${w.map(x => `<i>${x}</i>`).join('')}</div>`;
const tick = (cols, rows) => `<table class="tt"><tr><th></th>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(([name, ok]) => `<tr><td>${name}</td>${cols.map((c, i) => `<td class="tk"${i === ok ? ' data-ok' : ''}></td>`).join('')}</tr>`).join('')}</table>`;
const tf = (n, t, ok) => q(n, t, opts(ok ? ['*True', 'False'] : ['True', '*False']));
const lines = (k, a) => `<div class="lines" contenteditable spellcheck="false" style="height:${k * 46}px"></div><div class="ak">${a}</div>`;
const blk = (c, t, hat) => `<span class="blk ${c}${hat ? ' hat' : ''}">${t}</span>`;
const flag = `<svg viewBox="0 0 20 20" class="flag"><path d="M4 2v16" stroke="#2a7d2a" stroke-width="2.4"/><path d="M5 3c4-2 6 2 11 0v8c-5 2-7-2-11 0z" fill="#4cbf56"/></svg>`;
const val = (t) => `<span class="val">${t}</span>`;
const icon = {
  win: `<svg viewBox="0 0 24 24"><rect x="2" y="2" width="9" height="9" rx="1" fill="#4cc2ff"/><rect x="13" y="2" width="9" height="9" rx="1" fill="#4cc2ff"/><rect x="2" y="13" width="9" height="9" rx="1" fill="#4cc2ff"/><rect x="13" y="13" width="9" height="9" rx="1" fill="#4cc2ff"/></svg>`,
  search: `<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6" stroke="#fff" stroke-width="2.6" fill="none"/><path d="M15 15l6 6" stroke="#fff" stroke-width="2.6" stroke-linecap="round"/></svg>`,
  folder: `<svg viewBox="0 0 24 24"><path d="M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#ffc83d"/><path d="M2 9h20v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" fill="#ffd970"/></svg>`,
  web: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1f8fff"/><path d="M5 14c2-6 12-7 14-1-3-2-8-1-9 3 1 3 5 4 8 2-4 5-12 3-13-4z" fill="#3ee08f"/></svg>`,
  tray: `<svg viewBox="0 0 90 24"><path d="M3 9q9-8 18 0M6 13q6-5 12 0M10 17q2-2 4 0" stroke="#fff" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M34 9h4l5-4v14l-5-4h-4z" fill="#fff"/><path d="M47 8q3 4 0 8" stroke="#fff" stroke-width="2.2" fill="none"/><rect x="60" y="7" width="24" height="11" rx="2" stroke="#fff" stroke-width="2.2" fill="none"/><rect x="63" y="10" width="15" height="5" fill="#fff"/><rect x="85" y="10" width="3" height="5" fill="#fff"/></svg>`,
};

const UNITS = [
/* ---------- UNIT 1 ---------- */
{ title: 'Hardware and Software', body: `
<div class="card w1">${sh('A', 'Circle the correct answer', 4)}
${q(1, 'Which one is an <b>input</b> device?', opts(['Printer', '*Keyboard', 'Monitor']))}
${q(2, 'Which one is a <b>storage</b> device?', opts(['Speakers', 'Mouse', '*USB flash drive']))}
${q(3, '<b>Windows</b> is an example of…', opts(['application software', '*system software', 'hardware']))}
${q(4, 'Which program do we use to make <b>presentations</b>?', opts(['*PowerPoint', 'Linux', 'macOS']))}
</div>
<div class="card w1">${sh('B', 'Fill in the gaps', 4)}
${bank(['hardware', 'software', 'process', 'application'])}
${q(1, `A computer can receive, ${bl('process')}, store and present information.`)}
${q(2, `${bl('Hardware')} is the physical parts of a computer that you can see and touch.`)}
${q(3, `${bl('Software')} is the programs and instructions that tell the computer what to do.`)}
${q(4, `Word and Scratch are examples of ${bl('application')} software.`)}
</div>
<div class="card w2">${sh('C', 'Sort the devices', 6)}
${tick(['Input', 'Output', 'Storage'], [['Microphone', 0], ['Printer', 1], ['Hard drive', 2], ['Mouse', 0], ['Speakers', 1], ['Memory card', 2]])}
</div>
<div class="card w2">${sh('D', 'Hardware or software?', 6)}
${tick(['Hardware', 'Software'], [['Keyboard', 0], ['Scratch', 1], ['Monitor', 0], ['Word', 1], ['Linux', 1], ['Printer', 0]])}
</div>
<div class="card w1">${sh('E', 'Think about it', 2)}
${q('', `Name one <b>input</b> device and one <b>output</b> device you use in the ICT room.`)}
<div class="row2"><span>Input: ${bl('e.g. mouse', 230, 'v:input')}</span><span>Output: ${bl('e.g. monitor', 230, 'v:output')}</span></div>
</div>` },

/* ---------- UNIT 2 ---------- */
{ title: 'The Desktop', body: `
<div class="card w1">${sh('A', 'Label the parts of the taskbar', 5)}
${bank(['Start menu', 'Pinned apps', 'Taskbar', 'System tray', 'Date and time'])}
<div class="tbwrap">
  <span class="num" style="left:4.5%">2</span><span class="num" style="left:25%">5</span><span class="num" style="left:48%">4</span><span class="num" style="left:73%">1</span><span class="num" style="left:91%">3</span>
  <div class="tb"><i class="tbi win">${icon.win}</i><i class="tbi">${icon.search}</i><i class="tbi pin">${icon.folder}</i><i class="tbi pin">${icon.web}</i><span class="tbsp"></span><i class="tbi tray">${icon.tray}</i><span class="clock">10:30<br><small>Thu 3 Dec</small></span></div>
</div>
<div class="grid5">
  <span><b>1</b>${bl('System tray', 160, 'tray')}</span><span><b>2</b>${bl('Start menu', 160)}</span><span><b>3</b>${bl('Date and time', 160, 'date time|date & time|clock|time and date|time')}</span><span><b>4</b>${bl('Taskbar', 160)}</span><span><b>5</b>${bl('Pinned apps', 160, 'pinned|pinned app|pinned programs')}</span>
</div>
</div>
<div class="card w2">${sh('B', 'Name the window buttons', 3)}
<div class="wbtns">
  <div><span class="wb">–</span>${bl('Minimise', 170)}</div>
  <div><span class="wb"><i class="sq"></i></span>${bl('Maximise', 170, 'maximize|restore|maximise restore|maximize restore')}</div>
  <div><span class="wb x">✕</span>${bl('Close', 170)}</div>
</div>
</div>
<div class="card w2">${sh('C', 'Match the mouse action', 4)}
<div class="match">
  <div><b>Click</b>${bl('c', 54)}</div><div><b>Double-click</b>${bl('a', 54)}</div><div><b>Drag</b>${bl('d', 54)}</div><div><b>Right-click</b>${bl('b', 54)}</div>
</div>
<ol class="abc"><li>open a file or program</li><li>show a menu with more options</li><li>select an item</li><li>move an item to another place</li></ol>
</div>
<div class="card w1">${sh('D', 'True or false?', 4)}
${tf(1, 'The <b>wallpaper</b> is the background picture of the desktop.', 1)}
${tf(2, '<b>Minimise</b> closes the program completely.', 0)}
${tf(3, 'The <b>system tray</b> shows Wi-Fi, sound and battery.', 1)}
${tf(4, 'A <b>shortcut</b> is an icon that quickly opens a program or file.', 1)}
</div>
<div class="card w1">${sh('E', 'Problem solver', 2)}
${q(1, `Your window is too small to see your work. Which button do you click? ${bl('Maximise', 200, 'maximize|maximise button|maximize button')}`)}
${q(2, `You want to rename a file on the desktop. Which mouse action shows the menu? ${bl('Right-click', 200, 'right click|rightclick')}`)}
</div>` },

/* ---------- UNIT 3 ---------- */
{ title: 'Files and Folders', body: `
<div class="card w2">${sh('A', 'File or folder?', 6)}
${tick(['File', 'Folder'], [['Homework.docx', 0], ['ICT', 1], ['Project.jpg', 0], ['Science', 1], ['song.mp3', 0], ['My School', 1]])}
</div>
<div class="card w2">${sh('B', 'Fill in the gaps', 3)}
${q(1, `A ${bl('file', 130)} is a piece of information stored on the computer.`)}
${q(2, `A ${bl('folder', 130)} is a container that organises and groups files.`)}
${q(3, `When you delete a file, it goes to the ${bl('Recycle Bin', 200, 'bin|recycle|recycling bin|trash')}.`)}
</div>
<div class="card w1">${sh('C', 'Which action do I need?', 6)}
${bank(['Create', 'Rename', 'Copy', 'Move', 'Delete', 'Save'])}
<div class="cols2">
${q(1, `I need a new place to keep my Maths work. ${bl('Create', 140)}`)}
${q(2, `My folder is called “New folder”. I want to call it “Maths”. ${bl('Rename', 140)}`)}
${q(3, `I want a second copy of my picture. ${bl('Copy', 140)}`)}
${q(4, `My Scratch file is in Documents but it belongs in the ICT folder. ${bl('Move', 140)}`)}
${q(5, `I don't need this old file any more. ${bl('Delete', 140)}`)}
${q(6, `I finished my story and want to keep it with a name. ${bl('Save', 140)}`)}
</div></div>
<div class="card w1">${sh('D', 'Where does each file belong?', 4)}
<div class="treebox">
  <div class="tree"><span class="fd">My School</span><ul><li><span class="fd">English</span></li><li><span class="fd">Science</span></li><li><span class="fd">ICT</span><ul><li><span class="fd">Scratch</span></li><li><span class="fd">Flowgorithm</span></li></ul></li></ul></div>
  <div class="fq">
    ${q(1, `<b>cat_game.sb3</b> (a Scratch game) → ${bl('Scratch', 170)}`)}
    ${q(2, `<b>My_Story.docx</b> (a story I wrote) → ${bl('English', 170)}`)}
    ${q(3, `<b>Plants.docx</b> (my science report) → ${bl('Science', 170)}`)}
    ${q(4, `<b>Maze.fprg</b> (a flowchart) → ${bl('Flowgorithm', 170)}`)}
  </div>
</div></div>
<div class="card w1">${sh('E', 'Explain', 2)}
${q('', 'Give <b>two</b> reasons why we use folders.')}
<div class="row2"><span>1. ${bl('keep files organised', 330, 'v:reason')}</span><span>2. ${bl('find files quickly', 330, 'v:reason')}</span></div>
</div>` },

/* ---------- UNIT 4 ---------- */
{ title: 'Algorithms and Sequencing', body: `
<div class="card w2">${sh('A', 'Put the steps in order', 5)}
<p class="hint">Algorithm: Brush your teeth</p>
<div class="order">
  <div>${bl('4', 54)}Rinse your mouth.</div>
  <div>${bl('2', 54)}Put toothpaste on the brush.</div>
  <div>${bl('1', 54)}Pick up your toothbrush.</div>
  <div>${bl('3', 54)}Brush all your teeth.</div>
  <div>${bl('5', 54)}Put the brush away.</div>
</div></div>
<div class="card w2">${sh('B', 'Name each symbol', 4)}
<div class="syms">
  <div><span class="s-term"></span>${bl('Terminator', 190, 'terminal|start end|start/end|start or end|start|end')}</div>
  <div><span class="s-io"></span>${bl('Input / Output', 190, 'input output|input|output|in out|io|input or output')}</div>
  <div><span class="s-proc"></span>${bl('Process', 190, 'action|calculation')}</div>
  <div><span class="s-dec"></span>${bl('Decision', 190, 'question|decision box')}</div>
</div></div>
<div class="card w2">${sh('C', 'Complete the flowchart', 3)}
<p class="hint">Algorithm: Multiply two numbers</p>
<div class="flow">
  <span class="fw"><span class="f-term">Start</span></span><span class="fw"><span class="f-io">Input A</span></span><span class="fw"><span class="f-io">${bl('Input B', 140, 'b')}</span></span><span class="fw"><span class="f-proc">${bl('Product = A × B', 200, 'axb|a x b|product=axb|a times b|product = a times b|multiply a and b|a multiplied by b')}</span></span><span class="fw"><span class="f-io">Output Product</span></span><span class="fw"><span class="f-term">${bl('End', 90)}</span></span>
</div></div>
<div class="card w2">${sh('D', 'Fill in the gaps', 3)}
${bank(['order', 'flowchart', 'ordered'])}
${q(1, `An algorithm is a set of clear and ${bl('ordered', 150)} instructions.`)}
${q(2, `Sequencing means putting instructions in the correct ${bl('order', 140)}.`)}
${q(3, `A ${bl('flowchart', 160)} is a diagram that shows the steps of an algorithm.`)}
<div class="sep"></div>
${sh('E', 'Think about it', 2)}
${q(1, `Which symbol shows the question <b>“Is it raining?”</b> ${bl('Decision (diamond)', 220, 'decision|diamond|a diamond|decision symbol')}`)}
${q(2, `What are its two possible answers? ${bl('Yes / No', 160, 'yes no|yes and no|yes or no|no yes|true false')}`)}
</div>` },

/* ---------- UNIT 5 ---------- */
{ title: 'Understanding Variables', body: `
<div class="card w2">${sh('A', 'Name and value', 4)}
<div class="code">lives = 3</div>
<div class="nv"><span>Name: ${bl('lives', 120)}</span><span>Value: ${bl('3', 90)}</span></div>
<div class="code">player = "Sara"</div>
<div class="nv"><span>Name: ${bl('player', 120)}</span><span>Value: ${bl('"Sara"', 90, 'sara')}</span></div>
</div>
<div class="card w2">${sh('B', 'Number or text?', 6)}
${tick(['Number', 'Text'], [['25', 0], ['"Ali"', 1], ['0', 0], ['"ICT"', 1], ['100', 0], ['"Year 5"', 1]])}
</div>
<div class="card w2">${sh('C', 'Trace the variable', 3)}
<div class="trace">
  <div><span class="code sm">score = 0</span> → score is ${bl('0', 70)}</div>
  <div><span class="code sm">score = 5</span> → score is ${bl('5', 70)}</div>
  <div><span class="code sm">score = 8</span> → score is ${bl('8', 70)}</div>
</div>
<p class="hint">The final value of score is the last one stored.</p>
</div>
<div class="card w2">${sh('D', 'Circle the correct answer', 2)}
${q(1, 'Which is the best name for a game score?', opts(['*score', 'x9q', 'thing']))}
${q(2, 'Which value is <b>text</b> (a string)?', opts(['12', '*"Hello"', '0']))}
</div>
<div class="card w1">${sh('E', 'Fill in the gaps', 3)}
${bank(['container', 'changed', '=', 'name'])}
${q(1, `A variable is a named ${bl('container', 170)} that stores information in a program.`)}
${q(2, `We give a value to a variable using the assignment operator ${bl('=', 70)} .`)}
${q(3, `A variable's value can be ${bl('changed', 150)} at any time during a program.`)}
</div>
<div class="card w1">${sh('F', 'Your turn: two variables about you', 2)}
<div class="row2"><span class="code sm">name = ${bl('"your name"', 220, 'v:strname')}</span><span class="code sm">age = ${bl('your age, e.g. 11', 160, 'v:num')}</span></div>
<p class="hint">Remember: text goes inside “quotation marks”, numbers do not.</p>
</div>` },

/* ---------- UNIT 6 ---------- */
{ title: 'Scratch 3: Interface', body: `
<div class="card w1">${sh('A', 'Label the Scratch 3 interface', 5)}
${bank(['Menu bar', 'Blocks palette', 'Coding area', 'Stage', 'Sprites list'])}
<div class="ui">
  <div class="ui-top"><span class="num in">3</span><i></i><i></i><i></i><span class="pj"></span><span class="go">${flag}<i class="stop"></i></span></div>
  <div class="ui-main">
    <div class="ui-pal"><span class="num in">2</span>${['#4c97ff', '#9966ff', '#cf63cf', '#ffbf00', '#ffab19', '#5cb1d6', '#59c059', '#ff8c1a'].map(c => `<i style="background:${c}"></i>`).join('')}</div>
    <div class="ui-code"><span class="num in">5</span>${blk('ev', 'when ' + flag + ' clicked', 1)}${blk('mo', 'move 10 steps')}${blk('lo', 'say Hello!')}</div>
    <div class="ui-right"><div class="ui-stage"><span class="num in">1</span><span class="ball"></span></div><div class="ui-spr"><span class="num in">4</span><i></i><i></i></div></div>
  </div>
</div>
<div class="grid5">
  <span><b>1</b>${bl('Stage', 160)}</span><span><b>2</b>${bl('Blocks palette', 160, 'palette|block palette|blocks')}</span><span><b>3</b>${bl('Menu bar', 160, 'menu')}</span><span><b>4</b>${bl('Sprites list', 160, 'sprite list|sprites|sprite')}</span><span><b>5</b>${bl('Coding area', 160, 'code area|scripts area|script area|scripts|coding')}</span>
</div></div>
<div class="card w2">${sh('B', 'Name the block category', 6)}
<div class="cat">
  <div>${blk('mo', 'move 10 steps')}${bl('Motion', 150)}</div>
  <div>${blk('lo', 'say Hello!')}${bl('Looks', 150)}</div>
  <div>${blk('ev', 'when ' + flag + ' clicked', 1)}${bl('Events', 150)}</div>
  <div>${blk('co', 'wait 1 seconds')}${bl('Control', 150)}</div>
  <div>${blk('se', 'key space pressed?')}${bl('Sensing', 150)}</div>
  <div>${blk('va', 'change score by 1')}${bl('Variables', 150)}</div>
</div></div>
<div class="card w2">${sh('C', 'Circle the correct answer', 3)}
${q(1, 'Which button starts a project?', opts(['*green flag', 'red stop', 'File menu']))}
${q(2, 'Where does the project run?', opts(['Coding area', '*Stage', 'Palette']))}
${q(3, 'A character in Scratch is called a…', opts(['block', 'script', '*sprite']))}
<div class="sep"></div>
${sh('D', 'True or false?', 3)}
${tf(1, 'Scratch 3 uses drag-and-drop blocks.', 1)}
${tf(2, 'The Sprites list shows all the blocks.', 0)}
${tf(3, '<b>Operators</b> blocks do calculations.', 1)}
</div>` },

/* ---------- UNIT 7 ---------- */
{ title: 'Scratch 3: A Simple Project', body: `
<div class="card w2">${sh('A', 'Order the workflow', 5)}
<div class="order">
  <div>${bl('4', 54)}Test and improve the project.</div>
  <div>${bl('1', 54)}Plan the idea.</div>
  <div>${bl('5', 54)}Save and share it.</div>
  <div>${bl('3', 54)}Build the program using blocks.</div>
  <div>${bl('2', 54)}Choose sprites and a background.</div>
</div></div>
<div class="card w2">${sh('B', 'Match each key term', 5)}
<div class="match">
  <div><b>Sprite</b>${bl('b', 54)}</div><div><b>Stage</b>${bl('c', 54)}</div><div><b>Block</b>${bl('d', 54)}</div><div><b>Script</b>${bl('a', 54)}</div><div><b>Event</b>${bl('e', 54)}</div>
</div>
<ol class="abc"><li>a set of blocks joined together</li><li>a character or object</li><li>the area where the project runs</li><li>a command that makes something happen</li><li>a block that starts an action</li></ol>
</div>
<div class="card w1">${sh('C', 'Read the script and answer', 3)}
<div class="split">
  <div class="script">${blk('ev', 'when ' + flag + ' clicked', 1)}${blk('mo', 'move ' + val(10) + ' steps')}${blk('lo', 'say ' + val('Hello!') + ' for ' + val(2) + ' seconds')}${blk('mo', 'move ' + val(10) + ' steps')}</div>
  <div>
    ${q(1, `How many steps does the sprite move altogether? ${bl('20', 90, 'twenty|20 steps')}`)}
    ${q(2, `What does the sprite say? ${bl('Hello!', 130, 'hello')}`)}
    ${q(3, `For how long does it speak? ${bl('2 seconds', 150, '2|2 secs|2 sec|two seconds|2s|two')}`)}
  </div>
</div></div>
<div class="card w1">${sh('D', 'Spot the bug', 2)}
<div class="split">
  <div class="script">${blk('mo', 'move ' + val(10) + ' steps')}${blk('lo', 'say ' + val('Hi!') + ' for ' + val(2) + ' seconds')}</div>
  <div>
    <p class="hint" style="margin-top:0">Sam clicks the green flag but <b>nothing happens</b>.</p>
    ${q(1, `Which block is missing? ${bl('when green flag clicked', 280, 'when flag clicked|when green flag is clicked|green flag|when clicked|when the green flag is clicked')}`)}
    ${q(2, `Where should it go? ${bl('at the top', 160, 'top|the top|at top|first|at the start|start|beginning|at the beginning')}`)}
  </div>
</div></div>
<div class="card w1">${sh('E', 'Mini challenge: number the blocks', 3)}
<p class="hint">Goal: when the green flag is clicked, the sprite waits 1 second, then moves.</p>
<div class="jumble">
  <div>${bl('2', 54)}${blk('co', 'wait ' + val(1) + ' seconds')}</div>
  <div>${bl('1', 54)}${blk('ev', 'when ' + flag + ' clicked', 1)}</div>
  <div>${bl('3', 54)}${blk('mo', 'move ' + val(10) + ' steps')}</div>
</div></div>` },

/* ---------- UNIT 8 ---------- */
{ title: 'Scratch 3: Variables', body: `
<div class="card w2">${sh('A', 'Order the steps', 4)}
<div class="order">
  <div>${bl('4', 54)}Click <b>OK</b>.</div>
  <div>${bl('1', 54)}Go to the <b>Variables</b> category.</div>
  <div>${bl('3', 54)}Give it a name (e.g. score).</div>
  <div>${bl('2', 54)}Click <b>Make a Variable</b>.</div>
</div></div>
<div class="card w2">${sh('B', 'Match the block to its job', 4)}
<div class="match blocks">
  <div>${blk('va', 'set ' + val('score') + ' to ' + val(0))}${bl('b', 54)}</div>
  <div>${blk('va', 'change ' + val('score') + ' by ' + val(1))}${bl('d', 54)}</div>
  <div>${blk('va', 'show variable ' + val('score'))}${bl('a', 54)}</div>
  <div>${blk('va', 'hide variable ' + val('score'))}${bl('c', 54)}</div>
</div>
<ol class="abc"><li>displays the variable on the stage</li><li>gives the variable a value</li><li>removes the variable from the stage</li><li>increases or decreases the value</li></ol>
</div>
<div class="card w1">${sh('C', 'Trace the scripts: find the final value', 3)}
<div class="split three">
  <div class="script">${blk('ev', 'when ' + flag + ' clicked', 1)}${blk('va', 'set ' + val('score') + ' to ' + val(0))}${blk('va', 'change ' + val('score') + ' by ' + val(1))}${blk('va', 'change ' + val('score') + ' by ' + val(1))}${blk('va', 'change ' + val('score') + ' by ' + val(2))}<p>score = ${bl('4', 80)}</p></div>
  <div class="script">${blk('ev', 'when ' + flag + ' clicked', 1)}${blk('va', 'set ' + val('lives') + ' to ' + val(3))}${blk('va', 'change ' + val('lives') + ' by ' + val(-1))}<p>lives = ${bl('2', 80)}</p></div>
  <div class="script">${blk('ev', 'when ' + flag + ' clicked', 1)}${blk('va', 'set ' + val('coins') + ' to ' + val(5))}${blk('va', 'change ' + val('coins') + ' by ' + val(5))}<p>coins = ${bl('10', 80)}</p></div>
</div></div>
<div class="card w2">${sh('D', 'Fill in the gaps', 3)}
${bank(['set', 'change', 'interactive'])}
${q(1, `We use ${bl('set', 110)} to give a starting value.`)}
${q(2, `We use ${bl('change', 120)} to add to or take away from a value.`)}
${q(3, `Variables make projects more ${bl('interactive', 160)}.`)}
</div>
<div class="card w2">${sh('E', 'Final challenge', 3)}
<p class="hint" style="margin-top:0">Write the 3 blocks for a game that starts with <b>3 lives</b> and shows lives on the stage.</p>
<div class="wblocks"><div>1 ${bl('when green flag clicked', 300, 'when flag clicked|when green flag is clicked|when clicked|when the green flag is clicked')}</div><div>2 ${bl('set lives to 3', 300, 'set lives 3|lives = 3|set lives to three')}</div><div>3 ${bl('show variable lives', 300, 'show lives|show variable|show variable lives on the stage')}</div></div>
</div>` },
];

const stars = (cls = '', ro) => `<span class="stars ${cls}">${[1, 2, 3].map(i => `<i class="${ro ? 'rstar' : 'star'}" data-s="${i}"><svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z"/></svg></i>`).join('')}</span>`;
const waves = `<svg class="wv top" viewBox="0 0 1055 90" preserveAspectRatio="none"><path d="M0 0h1055v38C860 70 700 18 520 34S180 74 0 40z" fill="#1d4fb8"/><path d="M0 40c180 34 340-6 520-6s340 36 535 4" stroke="#ffc83d" stroke-width="7" fill="none"/></svg>
<svg class="wv bot" viewBox="0 0 1055 90" preserveAspectRatio="none"><path d="M0 90h1055V46C880 14 700 70 520 52S170 14 0 48z" fill="#1d4fb8"/><path d="M0 48c170-34 340 4 520 4s360-56 535-6" stroke="#ffc83d" stroke-width="7" fill="none"/></svg>`;
const head = (small, title) => `<div class="hd"><img class="av" src="img/sarra.jpg" alt=""><div class="rib"><small>${small}</small><h2>${title}</h2></div></div>`;
const chkIcon = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg>`;

function exPage(u, d) {
  const total = [...d.body.matchAll(/data-m="(\d+)"/g)].reduce((s, m) => s + +m[1], 0);
  d.total = total;
  return `<div class="ex prac" data-u="${u}">${waves}${head(`Unit ${u} · Practice`, d.title)}
  <div class="bd">${d.body}</div>
  <div class="ft"><button class="chk" data-u="${u}">${chkIcon}<span>Check my answers</span></button><span class="res">Score <b class="sc">–</b> / ${total}<i class="pc"></i></span><span class="conf">Confidence ${stars()}</span></div></div>`;
}
UNITS.forEach((d, i) => { d.html = exPage(i + 1, d); });

const TOPICS = ['Computer Basics: Hardware and Software', 'The Desktop and Its Components', 'Managing Files and Folders', 'Algorithms and Sequencing', 'Understanding Variables', 'Scratch 3: Interface and Components', 'Scratch 3: Creating a Simple Program', 'Scratch 3: Variables and Simple Programs'];
const SHORT = ['Hardware & Software', 'The Desktop', 'Files & Folders', 'Algorithms', 'Variables', 'Scratch: Interface', 'Scratch: Simple Project', 'Scratch: Variables'];

function howTo() {
  const steps = [['Read', 'Read the lesson notes on the left-hand page. Look at the pictures and the key takeaways.'], ['Practise', 'Answer the practice page on the right without looking back at the notes.'], ['Check', 'Press <strong>Check my answers</strong>. Green means correct, red shows you the right answer.'], ['Improve', 'Read the notes again, press <strong>Try again</strong> and fix your mistakes.']];
  const auto = [['1:00', 'Stay on a notes page for <b>1 minute</b> and it is ticked as read in your tracker.'], [chkIcon, 'Your practice page is <b>marked instantly</b> and your score goes into your tracker.'], ['★', 'At the end of the booklet, your <b>results page</b> adds up all your scores.']];
  return `<div class="ex">${waves}${head('Before you start', 'How to Use This Booklet')}
  <div class="bd">
   <div class="card w1"><div class="steps">${steps.map((s, i) => `<div><b>${i + 1}</b><h4>${s[0]}</h4><p>${s[1]}</p></div>`).join('')}</div></div>
   <div class="card w1 auto">${sh('', 'Your booklet works for you', 0).replace(/<em>.*?<\/em>/, '').replace('<b></b>', '')}
    ${auto.map(a => `<div class="au-row"><span class="au-ic">${a[0]}</span><p>${a[1]}</p></div>`).join('')}</div>
   <div class="card w1 tips"><h4>Top revision tips</h4><ul><li>Revise a little every day: one unit at a time is plenty.</li><li><b>Cover, say, check:</b> cover the notes, say the key words out loud, then check.</li><li>Practise in Scratch 3 itself: try the mini challenges for real.</li><li>Stuck? Write your question down and ask Mrs Sarra in class.</li></ul></div>
  </div></div>`;
}

function tracker() {
  return `<div class="ex">${waves}${head('Fills in by itself', 'My Revision Tracker')}
  <div class="bd">
   <div class="card w1 who"><span>Name: <b class="js-name wl"></b></span><span>Class: <b class="js-class wl sm"></b></span><button class="edit-name">Change</button></div>
   <div class="card w1">
    <table class="trk"><tr><th>Unit</th><th>Topic</th><th>Notes read</th><th>Practice done</th><th>Score</th><th>Confidence</th></tr>
    ${TOPICS.map((t, i) => `<tr><td><span class="ub u${i + 1}">${i + 1}</span></td><td>${t}</td><td class="auto" data-tr="nr" data-u="${i + 1}"></td><td class="auto" data-tr="pd" data-u="${i + 1}"></td><td class="auto scr" data-tr="sc" data-u="${i + 1}">– / ${UNITS[i].total}</td><td data-tr="cf" data-u="${i + 1}">${stars('sm', 1)}</td></tr>`).join('')}</table>
   </div>
   <div class="card w1 prog-card"><div class="pl"><b>Booklet progress</b><span class="js-prog">0 of 16 tasks done</span></div><div class="bar"><i class="js-progbar"></i></div>
   <p class="hint">Notes are ticked after 1 minute on the page. Scores appear when you press <b>Check my answers</b>.</p></div>
  </div></div>`;
}

function cert() {
  return `<div class="ex cert">${waves}${head('All your hard work', 'My Results')}
  <div class="bd">
   <div class="card w1 c-top"><div><small>Well done,</small><b class="js-name big"></b><span>Class <b class="js-class"></b></span></div>
     <div class="c-score"><b class="js-total">–</b><span>out of <i class="js-max"></i></span><em class="js-pct"></em></div></div>
   <div class="card w1"><table class="ctab">${SHORT.map((t, i) => `<tr><td><span class="ub u${i + 1}">${i + 1}</span></td><td>${t}</td><td class="cbar"><i data-cb="${i + 1}"></i></td><td class="cs" data-cs="${i + 1}">– / ${UNITS[i].total}</td></tr>`).join('')}</table></div>
   <div class="card w1 c-msg"><span class="bigstars">${stars('', 1)}</span><p class="js-msg">Complete the practice pages to see your results here.</p>
     <div class="c-act"><button class="cbtn send-res"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l18-8-8 18-2-8z"/></svg>Send my results to Mrs Sarra</button><button class="cbtn gold open-cert"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="9" r="6"/><path d="M8.5 14l-1.5 7 5-3 5 3-1.5-7"/></svg><span class="js-certlbl">My certificate</span></button></div>
     <p class="js-sendst sendst"></p></div>
  </div></div>`;
}

const plate = (inner) => `<div class="endp"><div class="plate">${inner}</div></div>`;
const endFront = () => plate(`<small>This booklet belongs to</small><b class="js-name wl"></b><span>Class: <b class="js-class wl sm"></b></span><em>Year 5 ICT · Mrs Sarra Ben Amara</em>`);
const endBack = () => plate(`<small>Keep practising!</small><b class="kp">Every expert was once a beginner.</b><em>Year 5 ICT · Mrs Sarra Ben Amara</em>`);

return { UNITS, howTo, tracker, cert, endFront, endBack };
})();
