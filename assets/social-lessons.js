/* 第三、四單元共用關卡。課程檔提供玩法、頁碼、題目和重點。 */
const SocialLesson = (() => {
  const art = SocialArt;
  const noteColors = ['day', 'ice', 'body', 'safe'];

  function textAt(x, y, value, size = 25, fill = '#27374f') {
    return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-weight="700" font-size="'+size+'" fill="'+fill+'">'+escH(value)+'</text>';
  }

  function wrappedText(x, y, value, max, size = 23, centered = false) {
    const lines = [];
    let line = '';
    for (const char of value) {
      if (textW(line + char, size) > max) {
        lines.push(line);
        line = '';
      }
      line += char;
    }
    if (line) lines.push(line);
    const offset = centered ? (lines.length-1)*(size+6)/2 : 0;
    return lines.map((entry, i) => textAt(x, y-offset+i*(size+6), entry, size)).join('');
  }

  function button(label, className, action) {
    const element = document.createElement('button');
    element.type = 'button';
    element.className = className;
    element.textContent = label;
    element.addEventListener('click', action);
    controls.append(element);
    return element;
  }

  function panelButtonGroup(choices, onSelect) {
    const panel = document.createElement('div');
    panel.className = 'answers topic-options';
    for (const [index, choice] of choices.entries()) {
      const answer = document.createElement('button');
      answer.type = 'button';
      answer.className = 'ans';
      answer.textContent = choice.label;
      answer.dataset.choice = index;
      answer.onclick = () => onSelect(choice, answer);
      panel.append(answer);
    }
    controls.append(panel);
    return panel;
  }

  function targetBoxes(choices, layout) {
    if (layout === 'week') {
      return choices.map((choice, i) => ({choice,x:60+i*232,y:232,w:216,h:128}));
    }
    const columns = choices.length > 3 ? 3 : choices.length;
    const twoRows = choices.length > columns;
    const boxWidth = Math.min(290, (712 - 18*(columns-1))/columns);
    return choices.map((choice, i) => {
      const row = Math.floor(i/columns);
      const rowCount = Math.min(columns, choices.length-row*columns);
      const start = (800 - (boxWidth*rowCount + 18*(rowCount-1)))/2;
      return {choice, x:start+(i%columns)*(boxWidth+18), y:222+row*74, w:boxWidth, h:twoRows ? 66 : 105};
    });
  }

  function drawTarget(box, index) {
    const {choice, x, y, w, h} = box;
    const icon = choice.icon && h > 80;
    return '<g class="topic-zone" data-zone="'+index+'"><rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="18"/>'+
      (icon ? art.icon(choice.icon,x+w/2-31,y+3,.52) : '')+
      wrappedText(x+w/2,y+(icon ? 84 : h/2+7),choice.label,w-16,20,true)+'</g>';
  }

  function question(page, q, answer, alternatives, ex, tip, icon) {
    return {type:'single', page, q, opts:[answer,...alternatives], a:0, ex, tip, icon};
  }

  function orderQuestion(page, q, entries, ex, tip) {
    const tiles = Object.fromEntries(entries.map((entry, i) => ['s'+i,{h:escH(entry),t:entry}]));
    return {type:'order', page, q, tiles, right:Object.keys(tiles), ex, tip, text:true, cols:2};
  }

  function match(page, prompt, choices, rows, tip) {
    return {kind:'match', page, prompt, choices, rows:rows.map(([label, right, explanation, rowPage, rowTip]) =>
      ({label,right,explanation,page:rowPage ?? page,tip:rowTip ?? tip}))};
  }

  function sequence(page, prompt, entries, tip) {
    return {kind:'order', page, prompt, entries, tip};
  }

  function explore(page, prompt, cards, options = {}) {
    return {kind:'explore', page, prompt, cards, ...options};
  }

  function mount(lesson) {
    const {intro, unit, notes, games, title, master, gameIcons} = lesson;
    const lastRequired = games.map(game => Boolean(game.bonus)).lastIndexOf(false);
    const artFor = game => game.icons || gameIcons;
    const activities = games.map(() => ({round:0, finished:0, order:[], seen:new Set()}));
    QUIZ_TITLE = '小測驗・'+title;
    MASTER = master;
    QUIZ = lesson.quiz.map(({icon, ...q}) => icon
      ? {...q, pic:'<svg class="topic-quiz-art" viewBox="0 0 120 106" aria-hidden="true">'+art.icon(icon,0,0)+'</svg>'}
      : q);

    document.querySelector('#topicNotes').innerHTML = notes.map(([name,pages,items], i) =>
      '<section class="note '+noteColors[i%noteColors.length]+'"><h3><i></i>'+escH(name)+'（p.'+escH(pages)+'）</h3><ul>'+
      items.map(item => '<li>'+escH(item)+'</li>').join('')+'</ul></section>'
    ).join('');

    function sceneBackground(game, page, prompt, subtitle = '', night = false, iconY = 83) {
      const icons = artFor(game);
      const motif = icons.map((key, i) => art.icon(key,400+(i-(icons.length-1)/2)*106-43,iconY,.73)).join('');
      stage.innerHTML = art.landscape(800,450,unit,night)+motif+
        '<rect x="36" y="163" width="728" height="50" rx="17" fill="#fff" fill-opacity=".93"/>'+
        wrappedText(400,195,prompt,690,21)+
        (subtitle ? wrappedText(400,411,subtitle,710,19) : '')+
        bookPill(page);
    }

    function dialog(who, message) {
      setDialog(who,escH(message));
      say(message);
    }

    function showIntro() {
      const photo = unit === 3 ? 'flower-field' : 'fern';
      function render(icon, caption, page) {
        stage.innerHTML = '<rect width="800" height="450" fill="#faf7ed"/>'+
          '<image href="../../assets/science-final/'+photo+'.jpg" x="480" width="320" height="450" preserveAspectRatio="xMidYMid slice"/>'+
          art.icon(icon,171,126,1.12)+wrappedText(240,310,caption,420,26,true)+bookPill(page);
      }
      const choices = intro.choices.map(([icon,label,reply,scene,page]) => ({icon,label,reply,scene,page}));
      render(gameIcons[0],title,choices[0].page);
      setDialog('yellow',escH(intro.prompt));
      setTask('選一個你想試的做法。');
      const panel = panelButtonGroup(choices,(choice,selected) => {
        unlockAudio();
        for (const item of panel.children) item.setAttribute('aria-pressed',String(item === selected));
        render(choice.icon,choice.label,choice.page);
        dialog('yellow',choice.reply);
        taskDone('可以看看另一個選擇，或前往你選的關卡。');
        enter.hidden = false;
        enter.textContent = '前往「'+choice.scene+'」';
        enter.onclick = () => goTo(1+games.findIndex(game => game.label === choice.scene));
      });
      const enter = button('前往關卡','primary-btn',() => {});
      enter.hidden = true;
    }

    function advance(game, index, state) {
      state.round++;
      state.finished = 0;
      state.order = [];
      state.seen = new Set();
      if (state.round === game.rounds.length) {
        drawGame(game,index);
        taskDone('任務完成！按「下一步」繼續。');
        if (index === lastRequired) openNotes();
      } else {
        drawGame(game,index);
      }
    }

    function drawGame(game, index) {
      const state = activities[index];
      if (state.round === game.rounds.length) {
        controls.replaceChildren();
        sceneBackground(game,game.page,game.label,'任務完成！');
        setDialog(game.bonus ? 'rock' : 'yellow','你把線索都找齊了！');
        taskDone('任務完成！按「下一步」繼續。');
        if (state.card) {
          const summary = document.createElement('dl');
          summary.className = 'topic-card-summary';
          for (const [label, answer] of state.card) {
            const term = document.createElement('dt');
            term.textContent = label;
            const detail = document.createElement('dd');
            detail.textContent = answer;
            summary.append(term,detail);
          }
          controls.append(summary);
        }
        if (index >= lastRequired) button('打開重點整理','ghost-btn',openNotes);
        button('再玩一次','tool',() => {
          activities[index] = {round:0,finished:0,order:[],seen:new Set()};
          goTo(cur);
        });
        return;
      }
      const round = game.rounds[state.round];
      const nextRound = () => advance(game,index,state);
      const task = round.prompt || game.task;
      stage.onclick = null;
      stage.onpointerdown = stage.onpointerup = stage.onpointermove = stage.onpointercancel = null;
      stage.style.touchAction = '';
      controls.replaceChildren();
      $('#moreBtn').hidden = true;
      setDialog(game.bonus ? 'rock' : 'yellow',escH(game.task));
      function progress(value, total) {
        const prefix = game.rounds.length>1 ? (state.round+1)+'/'+game.rounds.length+' 組・' : '';
        setTask(escH(task),prefix+value+'/'+total);
      }
      if ((round.kind === 'match' && state.finished === round.rows.length) ||
          (round.kind === 'order' && state.order.length === round.entries.length)) {
        const count = round.kind === 'match' ? round.rows.length : round.entries.length;
        sceneBackground(game,round.page,round.prompt,'這組線索已完成！');
        progress(count,count);
        button('繼續任務','primary-btn',nextRound);
        return;
      }
      if (round.kind === 'match') playMatch(game,round,state,progress,nextRound);
      else if (round.kind === 'order') playOrder(game,round,state,progress,nextRound);
      else if (round.kind === 'explore') playExplore(game,round,state,progress,nextRound);
      else if (round.kind === 'write') playWrite(game,round,state,progress,nextRound);
      else if (round.kind === 'calendar') playCalendar(game,round,state,progress,nextRound);
      else playQuestion(game,round,progress,nextRound);
      if (index >= lastRequired) button('打開重點整理','ghost-btn',openNotes);
    }

    function playQuestion(game, q, progress, nextRound) {
      const prompt = q.q;
      const questionScene = q.picture ? {...game,icons:[]} : game;
      sceneBackground(questionScene,q.page,q.stageTitle || game.label,q.picture?.clue);
      progress(0,1);
      if (q.picture) {
        stage.insertAdjacentHTML('beforeend',art.icon(q.picture.icon,304,228,1.6));
        const clue = document.createElement('p');
        clue.className = 'topic-detail';
        clue.textContent = '圖中線索：'+q.picture.clue;
        controls.append(clue);
      }
      if (q.calendar) {
        const reference = document.createElement('details');
        reference.className = 'topic-calendar';
        const summary = document.createElement('summary');
        summary.textContent = '查閱節慶月曆';
        reference.append(summary,calendarPanel(q.calendar));
        controls.append(reference);
      }
      const ids = shuffle(q.opts.map((_, i) => i));
      askQ(escH(prompt),ids.map(i => escH(q.opts[i])),ids.indexOf(q.a),() => {
        progress(1,1);
        dialog('yellow','答對了！'+q.ex);
        button('繼續任務','primary-btn',nextRound).focus();
      },{hint:bookTip(q.page,q.tip)});
    }

    function calendarPanel(groups, active = 0, onView) {
      const panel = document.createElement('section');
      panel.className = 'topic-calendar-panel';
      panel.setAttribute('aria-label','節慶月曆');
      const switches = document.createElement('div');
      switches.className = 'topic-calendar-switches';
      const entries = document.createElement('div');
      entries.setAttribute('aria-live','polite');
      const buttons = groups.map(({label},i) => {
        const control = document.createElement('button');
        control.type = 'button';
        control.className = 'tool';
        control.textContent = label;
        control.onclick = () => {
          select(i);
          onView?.(i);
        };
        switches.append(control);
        return control;
      });
      function select(index) {
        const group = groups[index];
        buttons.forEach((control,i) => control.setAttribute('aria-pressed',String(i===index)));
        entries.innerHTML = '<table><caption>'+escH(group.label)+'節慶</caption>'+
          '<thead><tr><th scope="col">節慶</th><th scope="col">日期</th></tr></thead><tbody>'+
          group.rows.map(({name,date}) => '<tr><th scope="row">'+escH(name)+'</th><td>'+escH(date)+'</td></tr>').join('')+
          '</tbody></table>';
        if (group.note) {
          const note = document.createElement('p');
          note.className = 'topic-calendar-note';
          note.textContent = group.note;
          entries.append(note);
        }
      }
      panel.append(switches,entries);
      select(active);
      return panel;
    }

    function playCalendar(game, round, state, progress, nextRound) {
      sceneBackground(game,round.page,round.prompt,'先比對曆法，再找日期。');
      const active = state.calendarTab ?? 0;
      state.seen.add(active);
      const panel = calendarPanel(round.groups,active,index => {
        state.calendarTab = index;
        state.seen.add(index);
        update();
      });
      controls.append(panel);
      const next = button('開始易混淆練習','primary-btn',nextRound);
      function update() {
        progress(state.seen.size,round.groups.length);
        next.disabled = state.seen.size < round.groups.length;
      }
      update();
    }

    function playMatch(game, round, state, progress, nextRound) {
      const row = round.rows[state.finished];
      const options = round.choices.map(choice => typeof choice === 'string' ? {label:choice} : choice);
      const boxes = targetBoxes(options,round.layout);
      const canDrag = textW(row.label,19)<440;
      sceneBackground(game,row.page,round.prompt);
      stage.insertAdjacentHTML('beforeend',boxes.map(drawTarget).join('')+'<g id="dragLayer"></g>');
      function markPlacement(zone,item) {
        stage.querySelector('[data-zone="'+zone+'"]').classList.add('right');
        if (round.layout === 'week') {
          const {x,y,w} = boxes[zone];
          stage.querySelector('#dragLayer').insertAdjacentHTML('beforebegin',
            textAt(x+w/2,y+112,item.label.split('：')[0],20,'#276346'));
        }
      }
      if (round.layout === 'week') {
        for (const placed of round.rows.slice(0,state.finished)) {
          markPlacement(options.findIndex(({label}) => label===placed.right),placed);
        }
      }
      progress(state.finished,round.rows.length);
      const prompt = document.createElement('p');
      prompt.className = 'q-prompt topic-prompt';
      prompt.textContent = row.label;
      controls.append(prompt);
      if (!canDrag) stage.insertAdjacentHTML('beforeend',wrappedText(400,404,row.label,590,22));
      let answered = false;
      const panel = panelButtonGroup(options, (choice, el) => {
        if (choice.label === row.right) accept(options.indexOf(choice));
        else {
          restart(el,'wrong');
          wrongTip(row.page,row.tip);
        }
      });
      function accept(zone) {
        if (answered) return;
        answered = true;
        stage.onpointerdown = stage.onpointerup = stage.onpointermove = stage.onpointercancel = null;
        stage.onclick = null;
        stage.style.touchAction = '';
        stage.querySelector('#dragLayer').replaceChildren();
        markPlacement(zone,row);
        [...panel.children].forEach((el,i) => {
          el.disabled = true;
          if (i === zone) el.classList.add('right');
        });
        state.finished++;
        progress(state.finished,round.rows.length);
        $('#moreBtn').hidden = true;
        dialog('yellow','答對了！'+row.explanation);
        button(state.finished === round.rows.length ? '繼續任務' : '下一張線索', 'primary-btn', () => {
          if (state.finished === round.rows.length) nextRound();
          else drawGame(game,cur-1);
        }).focus();
      }
      function zoneAt(x,y) {
        const zone = boxes.findIndex(box => x>=box.x && x<=box.x+box.w && y>=box.y && y<=box.y+box.h);
        return zone < 0 ? null : zone;
      }
      if (canDrag) {
        dragGame({
          tokens:[{k:'current',label:escH(row.label),x:400,y:398}],
          zoneAt,
          accept:(_,zone) => options[zone].label === row.right,
          onRight:(_,zone) => accept(zone),
          onWrong:() => wrongTip(row.page,row.tip)
        });
      } else {
        stage.onclick = e => {
          const zone = e.target.closest('[data-zone]');
          if (zone) panel.children[Number(zone.dataset.zone)].click();
        };
      }
    }

    function playOrder(game, round, state, progress, nextRound) {
      const choices = shuffle(round.entries.map(label => ({label})));
      sceneBackground(game,round.page,round.prompt);
      const count = round.entries.length;
      const boxWidth = 690/count;
      const timeline = document.createElementNS('http://www.w3.org/2000/svg','g');
      stage.append(timeline);
      function renderOrder() {
        progress(state.order.length,count);
        timeline.innerHTML = round.entries.map((_,i) => {
          const cx = 55+boxWidth*(i+.5);
          const placed = state.order[i];
          return '<rect x="'+(cx-boxWidth/2+5)+'" y="254" width="'+(boxWidth-10)+'" height="111" rx="17" fill="'+(placed?'#ddf0d6':'#fffcf3')+'" stroke="'+(i===state.order.length?'#ba791e':'#a5b297')+'" stroke-width="3"/>'+
            textAt(cx,283,String(i+1),23)+ (placed ? wrappedText(cx,318,placed,boxWidth-24,19) : '');
        }).join('');
      }
      const panel = panelButtonGroup(choices,(choice,el) => {
        if (choice.label !== round.entries[state.order.length]) {
          restart(el,'wrong');
          wrongTip(round.page,round.tip);
          return;
        }
        state.order.push(choice.label);
        el.classList.add('right');
        el.disabled = true;
        renderOrder();
        if (state.order.length === count) {
          $('#moreBtn').hidden = true;
          dialog('yellow','順序正確，你把時間軸排好了！');
          button('繼續任務','primary-btn',nextRound).focus();
        } else {
          panel.querySelector('button:not(:disabled)').focus();
        }
      });
      [...panel.children].forEach((el,i) => {
        if (state.order.includes(choices[i].label)) { el.disabled = true; el.classList.add('right'); }
      });
      renderOrder();
    }

    function playExplore(game, round, state, progress, nextRound) {
      const boxes = targetBoxes(round.cards.map(([label,,icon]) => ({label,icon})));
      function renderCards(active) {
        const night = round.dayPreview && active === 1;
        sceneBackground(game,round.page,round.prompt,'',night);
        stage.insertAdjacentHTML('beforeend',boxes.map(drawTarget).join(''));
        if (round.dayPreview && active !== undefined) {
          stage.insertAdjacentHTML('beforeend',art.icon(night?'moon':'sun',631,70,.66));
        }
        for (const i of state.seen) stage.querySelector('[data-zone="'+i+'"]').classList.add('right');
      }
      renderCards([...state.seen].at(-1));
      const detail = document.createElement('p');
      detail.className = 'topic-detail';
      detail.setAttribute('aria-live','polite');
      let advanceButton;
      const required = round.chooseOne ? 1 : round.cards.length;
      const panel = panelButtonGroup(round.cards.map(([label]) => ({label})), (choice,el) => {
        const index = Number(el.dataset.choice);
        if (round.chooseOne) {
          state.seen.clear();
          [...panel.children].forEach(answer => answer.classList.remove('right'));
        }
        state.seen.add(index);
        el.classList.add('right');
        renderCards(index);
        detail.textContent = round.cards[index][1];
        say(detail.textContent);
        progress(state.seen.size,required);
        advanceButton.disabled = state.seen.size < required;
      });
      controls.append(detail);
      advanceButton = button('繼續任務','primary-btn',nextRound);
      advanceButton.disabled = state.seen.size < required;
      for (const i of state.seen) panel.children[i].classList.add('right');
      const activeCard = [...state.seen].at(-1);
      if (activeCard !== undefined) detail.textContent = round.cards[activeCard][1];
      progress(state.seen.size,required);
      stage.onclick = e => {
        const zone = e.target.closest('[data-zone]');
        if (zone) panel.children[Number(zone.dataset.zone)].click();
      };
    }

    function playWrite(game, round, state, progress, nextRound) {
      sceneBackground(game,round.page,round.prompt);
      progress(0,1);
      const form = document.createElement('form');
      form.className = 'topic-research';
      const inputs = [];
      for (const [i,[label, suggestion]] of round.fields.entries()) {
        const field = document.createElement('label');
        field.textContent = label;
        const input = document.createElement('input');
        input.placeholder = suggestion;
        input.setAttribute('aria-required','true');
        input.required = true;
        input.maxLength = 100;
        input.value = state.card?.[i][1] || '';
        field.append(input);
        form.append(field);
        inputs.push(input);
      }
      if (round.sample) {
        const sample = document.createElement('button');
        sample.type = 'button';
        sample.className = 'tool';
        sample.textContent = '帶入範例線索';
        sample.onclick = () => round.sample.forEach((value,i) => { if (value) inputs[i].value = value; });
        form.append(sample);
      }
      const submit = document.createElement('button');
      submit.textContent = '完成我的卡片';
      submit.className = 'primary-btn';
      form.append(submit);
      form.onsubmit = e => {
        e.preventDefault();
        const blank = inputs.find(input => !input.value.trim());
        if (blank) {
          blank.value = '';
          blank.reportValidity();
          return;
        }
        state.card = round.fields.map(([label],i) => [label,inputs[i].value.trim()]);
        inputs.forEach(input => input.readOnly = true);
        form.querySelectorAll('button').forEach(el => el.disabled = true);
        progress(1,1);
        dialog('rock','卡片完成了！把你的發現說給身邊的人聽。');
        button('完成這一關','primary-btn',nextRound).focus();
      };
      controls.append(form);
    }

    SCENES = [
      {label:'開場',build:showIntro},
      ...games.map((g,i) => ({label:g.label,build:() => drawGame(g,i)})),
      {label:'小測驗',quiz:true}
    ];
    done = SCENES.map(() => false);
    goTo(0);
  }

  return {mount,question,orderQuestion,match,sequence,explore};
})();
