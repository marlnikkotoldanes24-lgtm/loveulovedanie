(() => {
  const STORAGE_KEY = 'danies_arcade_letter_v1';

  const FILLER_WORDS = new Set([
    'i', 'you', 'the', 'to', 'and', 'of', 'in', 'a', 'that', 'we', 'for', 'it',
    'is', 'on', 'with', 'as', 'be', 'at', 'by', 'this', 'have', 'from', 'or',
    'are', 'but', 'not', 'what', 'all', 'when', 'can', 'if', 'there', 'their',
    'so', 'up', 'out', 'about', 'into', 'just', 'your', 'my', 'me', 'our', 'us',
    'na', 'ang', 'sa', 'ko', 'mo', 'natin', 'tayo', 'ng', 'mga', 'kung', 'pa',
    'rin', 'lang', 'naman', 'at', 'ay', 'yung'
  ]);

  const LETTER_PARAGRAPHS = [
    "Minsan naiisip ko kung gaano karaming bagay ang nangyari sa buhay natin bago tayo nagkakilala. All the experiences we've been through, the disappointments, the moments when things didn't go the way we wanted, and the times when we probably questioned if something good would ever come our way. I know life hasn't always been kind to us. There are days when everything feels so exhausting, na parang kahit anong gawin natin, may kulang pa rin. There are moments when we get tired of hoping for better days because we've been disappointed too many times. But love, whenever I think about all those things, I can't help but feel that maybe, just maybe, meeting you was one of the good things life had been saving for me.",
    "Alam mo, I don't think I've always been the person I wanted to become. There were times when disappointments made me think differently, when difficult experiences made me question myself, and when I slowly became someone who didn't expect too much from life anymore. Sometimes, when you've been through so much, you start convincing yourself na maybe this is just how things are supposed to be. You stop looking forward to things because you're afraid of being disappointed again. But then you came into my life, Danie. And somehow, you reminded me that there are still things worth looking forward to. You made me feel excited about ordinary days again. You gave me another reason to smile, another reason to look forward to tomorrow, and another reason to believe that good things can still happen.",
    "I want you to know, love, that I'm not asking life for something extraordinary. I don't need everything to go exactly as I planned, and I don't expect every day to be filled with happiness. If there's one thing I could wish for, it's the chance to experience a life where I get to keep loving you. Yung simpleng buhay lang, where we can wake up knowing that we still have each other, share stories about our day, laugh at silly things, and make memories out of moments that might seem ordinary to everyone else. I want those little things with you. Maybe to other people, they aren't much, but to me, having someone like you to share them with would already mean so much.",
    "And love, I hope you understand that I don't see you as someone who has to make my life perfect. I don't expect you to fix everything that has ever hurt me, and I don't want you to feel responsible for my happiness. I just want to experience the good and difficult parts of life with you. I want to be there when you're happy, but I also want to stay when things aren't going well. You don't have to pretend that everything is okay just to make me feel better. You can tell me when you're tired, when you're disappointed, or when you're having a hard time understanding your own feelings. I want us to be honest with each other, even when the truth isn't always easy to say. I want to love you in a way that doesn't make you feel like you have to be someone else just to deserve it.",
    "I know that loving each other doesn't mean we'll never experience pain. There will be times when we'll misunderstand each other, when our expectations won't match, or when life gets in the way of the things we want to do together. And maybe there will be days when we'll feel like we're asking for too much from each other or from life itself. But I hope we never allow those moments to make us forget how much we mean to each other. I don't want one difficult chapter to make us disregard all the beautiful ones we've written together. I want us to keep trying, keep communicating, and keep finding reasons to understand one another. Hindi naman natin kailangang maging perfect. We just have to be willing to grow together.",
    "Sometimes, I also wonder what the future has prepared for us. I don't know where life will take us, how many challenges we'll encounter, or how different things might become as time passes. But despite all those uncertainties, there's one thing I know I would love to keep: you. I want to see you achieve the things you've always dreamed of. I want to celebrate your little victories, comfort you when things don't go your way, and remind you how capable you are whenever you start doubting yourself. I want to witness the person you're becoming, and I hope you allow me to grow alongside you, too. I don't want to hold you back from becoming the person you want to be. Instead, I want to be someone who supports you while you chase everything your heart desires.",
    "Thank you, Danie, for coming into my life. Maybe you don't realize how much happiness you bring me just by being yourself. You probably don't notice how the simplest things you do can make my day better. Sometimes, it's just a message from you, a random story, your laughter, or even the little things you tell me about your day. They might seem insignificant, but I treasure them more than you know. I hope I can give you the same feeling. I hope that whenever life becomes disappointing, I can be one of the reasons you still believe that something good is waiting for you. I hope I can make you feel that you are loved, appreciated, and never alone.",
    "And if I could ask for one thing from life, love, it wouldn't be a perfect relationship or a future without problems. It would simply be the opportunity to keep choosing you. To have more mornings, more conversations, more silly arguments, more reconciliations, and more ordinary days where I get to call you mine. I know I can't control everything that happens around us, and I can't promise that we'll always get what we want. But if there's one thing I'll keep hoping for, it's that when life gives us the chance to be happy, we'll get to experience that happiness together.",
    "Maybe I've had my share of difficult days, and maybe there are still many things I haven't figured out. But meeting you made me realize that I haven't run out of reasons to dream. I still have so many things I want to experience, and so many memories I want to create. And if I get to wish for something just this once, I hope it's a lifetime where I get to love you, support you, and grow old with you. Not because I need you to make my life complete, but because life feels a little more beautiful when I get to share it with you.",
    "I love you so much, my Danie. I hope life becomes kinder to us. I hope we get the happiness we've both been waiting for, the opportunities we've been wishing for, and the peaceful days we sometimes think are too good to be true. And when those good times finally come, I hope we get to look at each other and realize that all those difficult days didn't stop us from finding something beautiful.",
    "If there's one thing I'll keep asking for, it's not a life without hardships. It's a life where, despite everything, I still get to come home to you. I hope that, for once, we get to have the kind of happiness we don't have to question, the kind of love we don't have to doubt, and the kind of future we can both look forward to.",
    "I loveee you, my Danie. And if life allows me just one wish, I hope it gives me more time with you. More chances to love you, more opportunities to make you happy, and more tomorrows where I can remind you that you're still the person I would choose.\n\nAfter everything life has put us through, I hope this time, we get the good things we've been wishing for. And I hope one of those good things is a lifetime together. Ikaw pa rin, love. This time, I hope I get to keep you for a very, very long time. ^^"
  ];

  const CHAPTER_CONFIG = [
    { type: 'fallingword', title: 'Starlight Words', desc: 'Type each falling word before it reaches the bottom!', goal: 6, words: ['STAR', 'HEART', 'GLOW', 'MOON', 'DREAM', 'NIGHT'] },
    { type: 'wordsearch', title: 'Finding Words', desc: 'Click the letters of the 5 hidden words from this chapter!', words: ['DANIE', 'SMILE', 'ORDINARY', 'TOMORROW', 'BELIEVE'] },
    { type: 'blockblast', title: 'Mini Block Blast', desc: 'Place pieces on the 6×6 grid to clear 2 lines!', goal: 2 },
    { type: 'jigsaw', title: 'Memory Tiles (3×3)', desc: 'Click two tiles to swap them into the right spots!', size: 3 },
    { type: 'guessword', title: 'Words from a Clue', desc: 'Read each clue and guess the hidden word!', clues: [
      { word: 'TOMORROW', clue: 'The day that comes right after today.' },
      { word: 'PROMISE', clue: 'A sincere commitment to do something.' },
      { word: 'SUPPORT', clue: 'To encourage and help someone stand strong.' },
      { word: 'FUTURE', clue: 'The time that is still ahead of us.' },
      { word: 'TOGETHER', clue: 'With each other; side by side.' }
    ] },
    { type: 'fallingword', title: 'Dreams on the Way', desc: 'Type the falling dreams before they drift away!', goal: 7, words: ['DREAM', 'HOPE', 'WISH', 'SLEEP', 'MAGIC', 'CLOUD', 'NIGHT'] },
    { type: 'wordsearch', title: 'Little Things', desc: 'Find the 5 words that remind me of you!', words: ['DANIE', 'MESSAGE', 'LAUGHTER', 'TREASURE', 'LOVED'] },
    { type: 'blockblast', title: 'Choosing You', desc: 'Clear 2 lines on the board to unlock the next words!', goal: 2 },
    { type: 'jigsaw', title: 'Stargazer Tiles (3×3)', desc: 'Swap tiles until the night sky is complete!', size: 3 },
    { type: 'guessword', title: 'Little Clue, Big Words', desc: 'Solve each word from its clue to unlock the chapter!', clues: [
      { word: 'KINDNESS', clue: 'Being caring, thoughtful, and gentle with others.' },
      { word: 'LAUGHTER', clue: 'The happy sound people make when something is funny.' },
      { word: 'MESSAGE', clue: 'A note or text sent to someone.' },
      { word: 'MEMORY', clue: 'Something special you remember from the past.' },
      { word: 'ALWAYS', clue: 'At every moment; forever and ever.' }
    ] },
    { type: 'wordsearch', title: 'Coming Home', desc: 'Find the 5 words about our future together!', words: ['HOME', 'FUTURE', 'DOUBT', 'QUESTION', 'HARDSHIPS'] },
    { type: 'fallingword', title: 'Hearts For Danie', desc: 'Type every falling word before it reaches the bottom!', goal: 8, words: ['DANIE', 'HEART', 'LOVE', 'HOME', 'FOREVER', 'CHOOSE', 'HAPPY', 'SMILE'] }
  ];

  // Parse paragraphs into token objects
  const parsedParagraphs = LETTER_PARAGRAPHS.map((text, pIdx) => {
    const tokens = text.split(/(\s+)/);
    let keyIndex = 0;
    const items = tokens.map((tok) => {
      if (/^\s+$/.test(tok)) return { type: 'space', raw: tok };
      const clean = tok.replace(/[^a-zA-Z0-9']/g, '').toLowerCase();
      const isKey = clean.length >= 4 && !FILLER_WORDS.has(clean);
      if (isKey) {
        return { type: 'key', raw: tok, keyId: keyIndex++ };
      }
      return { type: 'filler', raw: tok };
    });
    return { items, totalKeys: keyIndex, isBoldClosing: pIdx === 11 };
  });

  // State Management
  let allSaves = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
  let currentProfile = localStorage.getItem('danies_arcade_active_profile') || 'Danie';
  if (!allSaves[currentProfile]) {
    allSaves[currentProfile] = {
      sealBroken: false,
      currentChapter: 0,
      revealedCounts: Array(12).fill(0),
      finaleDone: false
    };
  }

  let state = allSaves[currentProfile];
  let activeIntervals = [];
  let hintCallback = null;
  let showAllUnlocked = false;
  let soundtrackAttempted = false;

  // DOM Elements
  const profileSelect = document.getElementById('profileSelect');
  const bgSong = document.getElementById('bgSong');
  const waxSealOverlay = document.getElementById('waxSealOverlay');
  const breakSealBtn = document.getElementById('breakSealBtn');
  const letterContent = document.getElementById('letterContent');
  const letterViewToggle = document.getElementById('letterViewToggle');
  const chapterIndicator = document.getElementById('chapterIndicator');
  const wordProgressIndicator = document.getElementById('wordProgressIndicator');
  const overallProgressFill = document.getElementById('overallProgressFill');
  const miniGameType = document.getElementById('miniGameType');
  const miniGameTitle = document.getElementById('miniGameTitle');
  const puzzleInstruction = document.getElementById('puzzleInstruction');
  const miniGoalText = document.getElementById('miniGoalText');
  const miniSaveStatus = document.getElementById('miniSaveStatus');
  const miniStage = document.getElementById('miniStage');
  const hintBtn = document.getElementById('hintBtn');
  const resetMiniBtn = document.getElementById('resetMiniBtn');
  const workspace = document.getElementById('workspace');
  const finaleKeepsake = document.getElementById('finaleKeepsake');
  const fullLetterCopy = document.getElementById('fullLetterCopy');
  const replayJigsawBtn = document.getElementById('replayJigsawBtn');

  profileSelect.value = currentProfile;

  function saveState() {
    allSaves[currentProfile] = state;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allSaves));
  }

  function clearActiveTimers() {
    activeIntervals.forEach((id) => clearInterval(id));
    activeIntervals = [];
  }

  // Start the soundtrack when the complete letter is unlocked.
  bgSong.volume = 0.45;
  function playSong() {
    if (soundtrackAttempted || !bgSong.paused) return;
    soundtrackAttempted = true;
    bgSong.play().catch((error) => {
      soundtrackAttempted = false;
      console.error('Could not start the secret-letter soundtrack:', error);
    });
  }

  // Profile Switcher
  profileSelect.addEventListener('change', (e) => {
    currentProfile = e.target.value;
    localStorage.setItem('danies_arcade_active_profile', currentProfile);
    showAllUnlocked = false;
    if (!allSaves[currentProfile]) {
      allSaves[currentProfile] = {
        sealBroken: false,
        currentChapter: 0,
        revealedCounts: Array(12).fill(0),
        finaleDone: false
      };
    }
    state = allSaves[currentProfile];
    initView();
  });

  // Break Wax Seal
  breakSealBtn.addEventListener('click', () => {
    state.sealBroken = true;
    saveState();
    waxSealOverlay.classList.add('hidden');
    renderLetter();
  });

  // Render Letter HTML
  function renderLetter(newlyRevealedFrom = -1, scrollToActive = true) {
    let html = `<div class="letter-opening">Love,</div>`;
    let totalKeysAll = 0;
    let totalRevealedAll = 0;
    const activeParagraphIndex = Math.min(state.currentChapter, parsedParagraphs.length - 1);
    const activeRevealedCount = state.revealedCounts[activeParagraphIndex] || 0;
    const previewParagraphIndex = state.currentChapter > 0 && activeRevealedCount === 0
      ? activeParagraphIndex - 1
      : activeParagraphIndex;

    parsedParagraphs.forEach((pObj, pIdx) => {
      totalKeysAll += pObj.totalKeys;
      const revCount = state.revealedCounts[pIdx] || 0;
      totalRevealedAll += Math.min(revCount, pObj.totalKeys);

      const isCompleted = revCount >= pObj.totalKeys;
      const isActive = pIdx === state.currentChapter && !isCompleted;
      const isFuture = pIdx > state.currentChapter;

      let classes = ['letter-para'];
      if (isCompleted) classes.push('completed');
      if (isActive) classes.push('active-chapter');
      if (isFuture) classes.push('locked-future');
      if (pIdx === previewParagraphIndex) classes.push('current-paragraph');
      if (pIdx === 11) classes.push('final-bold');

      const bodyHtml = pObj.items.map((item) => {
        if (item.type === 'space') {
          return item.raw.replace(/\n/g, '<br/>');
        }
        if (item.type === 'filler') {
          return `<span class="word-filler">${item.raw}</span>`;
        }
        if (item.keyId < revCount) {
          const animClass = (pIdx === state.currentChapter && item.keyId >= newlyRevealedFrom && newlyRevealedFrom !== -1)
            ? 'word-revealed'
            : 'word-key';
          return `<span class="${animClass}">${item.raw}</span>`;
        }
        const mask = '_'.repeat(Math.max(3, item.raw.length));
        return `<span class="word-blank">${mask}</span>`;
      }).join('');

      html += `<div class="${classes.join(' ')}" id="para-${pIdx}">${bodyHtml}</div>`;
    });

    letterContent.innerHTML = html;
    letterContent.classList.toggle('show-all-unlocked', showAllUnlocked);
    letterViewToggle.classList.toggle('hidden', !state.sealBroken);
    letterViewToggle.textContent = showAllUnlocked ? 'HIDE FULL LETTER' : 'SHOW FULL LETTER';
    letterViewToggle.setAttribute('aria-expanded', String(showAllUnlocked));

    const pct = Math.round((totalRevealedAll / totalKeysAll) * 100);
    overallProgressFill.style.width = `${pct}%`;
    wordProgressIndicator.textContent = `${pct}% UNLOCKED`;

    if (state.currentChapter < 12) {
      chapterIndicator.textContent = `CHAPTER ${state.currentChapter + 1} OF 12`;
    } else {
      chapterIndicator.textContent = `FINALE — THE LAST PIECE`;
    }

    const previewEl = document.getElementById(`para-${previewParagraphIndex}`);
    if (previewEl && scrollToActive) {
      previewEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  letterViewToggle.addEventListener('click', () => {
    showAllUnlocked = !showAllUnlocked;
    renderLetter(-1, false);
  });

  fullLetterCopy.addEventListener('click', (event) => {
    const toggleButton = event.target.closest('#finaleLetterToggle');
    if (!toggleButton) return;

    const showAll = fullLetterCopy.classList.toggle('show-all');
    toggleButton.textContent = showAll ? 'HIDE FULL LETTER' : 'SHOW FULL LETTER';
    toggleButton.setAttribute('aria-expanded', String(showAll));
  });

  // Reveal words incrementally for current chapter
  function advanceChapterWords(fraction) {
    const ch = state.currentChapter;
    if (ch >= 12) return;
    const pObj = parsedParagraphs[ch];
    const prevCount = state.revealedCounts[ch];
    const targetCount = Math.min(pObj.totalKeys, Math.ceil(pObj.totalKeys * fraction));

    if (targetCount > prevCount) {
      if (ch === parsedParagraphs.length - 1 && targetCount === pObj.totalKeys) {
        playSong();
      }

      let step = prevCount;
      const popTimer = setInterval(() => {
        step++;
        state.revealedCounts[ch] = step;
        saveState();
        renderLetter(step - 1, false);
        if (step >= targetCount) {
          clearInterval(popTimer);
          if (state.revealedCounts[ch] >= pObj.totalKeys) {
            setTimeout(() => {
              state.currentChapter++;
              saveState();
              renderLetter();
              loadCurrentStage();
            }, 900);
          }
        }
      }, 140);
      activeIntervals.push(popTimer);
    }
  }

  // Load Mini-Game or Grand Finale Jigsaw
  function loadCurrentStage() {
    clearActiveTimers();
    hintCallback = null;
    miniSaveStatus.textContent = '';
    miniSaveStatus.classList.remove('is-error');

    if (state.currentChapter >= 12) {
      launchFinaleKlimtJigsaw();
      return;
    }

    const cfg = CHAPTER_CONFIG[state.currentChapter];
    miniGameType.textContent = `CHAPTER ${state.currentChapter + 1} OF 12`;
    miniGameTitle.textContent = cfg.title;
    puzzleInstruction.textContent = cfg.desc;

    if (cfg.type === 'fallingword') buildFallingWordGame(cfg);
    else if (cfg.type === 'wordsearch') buildWordSearchGame(cfg);
    else if (cfg.type === 'blockblast') buildBlockBlastGame(cfg);
    else if (cfg.type === 'jigsaw') buildMiniJigsawGame(cfg);
    else if (cfg.type === 'guessword') buildGuessWordGame(cfg);
  }

  // ==========================================
  // MINI-GAME: TYPE THE FALLING WORD
  // ==========================================
  function buildFallingWordGame(cfg) {
    let typed = 0;
    let missed = 0;
    let currentWord = '';
    let top = 0;
    let fallTimer = null;
    let previousWord = '';
    let retryTimer = null;

    miniStage.innerHTML = `
      <div class="falling-word-arena" id="fallingWordArena" aria-label="Falling word area">
        <span class="falling-word-stars" aria-hidden="true">✦　✧　·　✦　·　✧</span>
        <div class="falling-word-track" id="fallingWordTrack"></div>
        <div class="falling-word-ground" aria-hidden="true"></div>
      </div>
      <form class="falling-word-form" id="fallingWordForm">
        <label for="fallingWordInput">Type the word before it falls</label>
        <div class="falling-word-entry">
          <input id="fallingWordInput" type="text" autocomplete="off" autocapitalize="characters" spellcheck="false" />
        </div>
        <p id="fallingWordFeedback" class="falling-word-feedback" role="status">Get ready!</p>
      </form>
    `;

    const arena = document.getElementById('fallingWordArena');
    const track = document.getElementById('fallingWordTrack');
    const form = document.getElementById('fallingWordForm');
    const input = document.getElementById('fallingWordInput');
    const feedback = document.getElementById('fallingWordFeedback');
    let wordElement = null;

    function updateStatus() {
      miniGoalText.textContent = `Words typed: ${typed} / ${cfg.goal} · Missed: ${missed}`;
    }

    function showFeedback(message, isGood = false) {
      feedback.textContent = message;
      feedback.classList.toggle('is-good', isGood);
      feedback.classList.toggle('is-missed', !isGood);
    }

    function spawnWord() {
      if (typed >= cfg.goal) return;
      const options = cfg.words.filter((word) => word !== previousWord);
      currentWord = options[Math.floor(Math.random() * options.length)] || cfg.words[0];
      previousWord = currentWord;
      top = 8;
      wordElement = document.createElement('span');
      wordElement.className = 'falling-word';
      wordElement.textContent = currentWord;
      wordElement.style.left = `${12 + Math.random() * 68}%`;
      wordElement.style.top = `${top}px`;
      track.replaceChildren(wordElement);
      input.value = '';
      input.focus({ preventScroll: true });

      fallTimer = setInterval(() => {
        top += 2;
        if (wordElement) wordElement.style.top = `${top}px`;
        if (top >= arena.clientHeight - 38) {
          clearInterval(fallTimer);
          fallTimer = null;
          currentWord = '';
          missed++;
          updateStatus();
          showFeedback('It got away! A new word is coming.', false);
          track.replaceChildren();
          retryTimer = setTimeout(spawnWord, 500);
          activeIntervals.push(retryTimer);
        }
      }, 30);
      activeIntervals.push(fallTimer);
    }

    updateStatus();
    spawnWord();

    function submitWord() {
      if (!currentWord) return;
      if (input.value.trim().toUpperCase() !== currentWord) {
        showFeedback('Not that word—keep typing!', false);
        input.select();
        return;
      }

      clearInterval(fallTimer);
      fallTimer = null;
      currentWord = '';
      input.value = '';
      typed++;
      updateStatus();
      showFeedback('You got it! Here comes another.', true);
      advanceChapterWords(typed / cfg.goal);
      track.replaceChildren();
      if (typed < cfg.goal) {
        retryTimer = setTimeout(spawnWord, 350);
        activeIntervals.push(retryTimer);
      } else {
        showFeedback('All the words are yours!', true);
        input.disabled = true;
      }
    }

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitWord();
    });

    input.addEventListener('input', () => {
      if (currentWord && input.value.trim().toUpperCase() === currentWord) {
        submitWord();
      }
    });

    hintCallback = () => {
      if (currentWord) showFeedback(`Hint: it starts with “${currentWord[0]}”.`, true);
      input.focus({ preventScroll: true });
    };
  }

  // ==========================================
  // MINI-GAME 2: FINDING WORDS
  // ==========================================
  function buildWordSearchGame(cfg) {
    const size = Math.max(8, ...cfg.words.map((word) => word.length));
    const saveKey = String(state.currentChapter);
    const wordSearchProgress = state.wordSearchProgress && state.wordSearchProgress[saveKey];
    let grid;
    let placedWords;
    let selected = [];

    function isValidCellKey(key) {
      if (typeof key !== 'string') return false;
      const match = /^(\d+),(\d+)$/.exec(key);
      return Boolean(match && Number(match[1]) < size && Number(match[2]) < size);
    }

    function isValidSavedProgress(saved) {
      if (
        !saved ||
        saved.size !== size ||
        !Array.isArray(saved.grid) ||
        saved.grid.length !== size ||
        !Array.isArray(saved.placedWords) ||
        saved.placedWords.length !== cfg.words.length ||
        !Array.isArray(saved.selected)
      ) {
        return false;
      }

      if (!saved.grid.every((row) =>
        Array.isArray(row) &&
        row.length === size &&
        row.every((letter) => typeof letter === 'string' && /^[A-Z]$/.test(letter))
      )) {
        return false;
      }

      return cfg.words.every((word, index) => {
        const placed = saved.placedWords[index];
        return Boolean(
          placed &&
          placed.word === word &&
          typeof placed.found === 'boolean' &&
          Array.isArray(placed.coords) &&
          placed.coords.length === word.length &&
          placed.coords.every((key, letterIndex) => {
            if (!isValidCellKey(key)) return false;
            const [row, column] = key.split(',').map(Number);
            return saved.grid[row][column] === word[letterIndex];
          })
        );
      });
    }

    if (isValidSavedProgress(wordSearchProgress)) {
      grid = wordSearchProgress.grid.map((row) => row.slice());
      placedWords = wordSearchProgress.placedWords.map((placed) => ({
        word: placed.word,
        coords: placed.coords.slice(),
        found: placed.found
      }));
      selected = wordSearchProgress.selected.filter(isValidCellKey);
      miniSaveStatus.textContent = 'Progress restored · auto-save on';
    } else {
      grid = Array.from({ length: size }, () => Array(size).fill(''));
      placedWords = [];

      cfg.words.forEach((word, idx) => {
        const row = idx;
        const startCol = Math.floor(Math.random() * (size - word.length + 1));
        const coords = [];
        for (let i = 0; i < word.length; i++) {
          grid[row][startCol + i] = word[i];
          coords.push(`${row},${startCol + i}`);
        }
        placedWords.push({ word, coords, found: false });
      });

      const alpha = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          if (!grid[r][c]) grid[r][c] = alpha[Math.floor(Math.random() * alpha.length)];
        }
      }
      miniSaveStatus.textContent = 'Auto-save on';
    }

    let foundCount = placedWords.filter((word) => word.found).length;
    miniGoalText.textContent = `Words Found: ${foundCount} / ${cfg.words.length}`;

    function persistWordSearchProgress() {
      if (!state.wordSearchProgress || typeof state.wordSearchProgress !== 'object' || Array.isArray(state.wordSearchProgress)) {
        state.wordSearchProgress = {};
      }
      state.wordSearchProgress[saveKey] = {
        size,
        grid,
        placedWords: placedWords.map((placed) => ({
          word: placed.word,
          coords: placed.coords,
          found: placed.found
        })),
        selected: selected.slice()
      };

      try {
        saveState();
        miniSaveStatus.textContent = 'Auto-saved';
        miniSaveStatus.classList.remove('is-error');
      } catch (error) {
        miniSaveStatus.textContent = 'Save failed';
        miniSaveStatus.classList.add('is-error');
        console.error('Could not save Secret Letter word-search progress:', error);
      }
    }

    function renderWS() {
      const chips = placedWords.map((w) =>
        `<span class="ws-chip ${w.found ? 'found' : ''}">${w.word}</span>`
      ).join('');

      let cellsHtml = '';
      for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
          const key = `${r},${c}`;
          const isSolved = placedWords.some((w) => w.found && w.coords.includes(key));
          const isSel = selected.includes(key);
          cellsHtml += `<div class="ws-cell ${isSolved ? 'solved' : ''} ${isSel ? 'selected' : ''}" data-key="${key}">${grid[r][c]}</div>`;
        }
      }

      miniStage.innerHTML = `
        <div class="ws-target-list">${chips}</div>
        <div class="ws-grid" style="--ws-size: ${size}">${cellsHtml}</div>
      `;

      miniStage.querySelectorAll('.ws-cell').forEach((cell) => {
        cell.addEventListener('click', () => {
          const k = cell.dataset.key;
          if (selected.includes(k)) {
            selected = selected.filter((x) => x !== k);
          } else {
            selected.push(k);
          }
          const previousFoundCount = foundCount;
          checkSelection();
          if (foundCount === previousFoundCount) persistWordSearchProgress();
          renderWS();
        });
      });
    }

    function checkSelection() {
      placedWords.forEach((pw) => {
        if (!pw.found && pw.coords.every((c) => selected.includes(c)) && selected.length === pw.coords.length) {
          pw.found = true;
          selected = [];
          foundCount++;
          miniGoalText.textContent = `Words Found: ${foundCount} / ${cfg.words.length}`;
          persistWordSearchProgress();
          advanceChapterWords(foundCount / cfg.words.length);
        }
      });
    }

    hintCallback = () => {
      const next = placedWords.find((w) => !w.found);
      if (next) {
        next.found = true;
        selected = [];
        foundCount++;
        miniGoalText.textContent = `Words Found: ${foundCount} / ${cfg.words.length}`;
        persistWordSearchProgress();
        advanceChapterWords(foundCount / cfg.words.length);
        renderWS();
      }
    };

    persistWordSearchProgress();
    renderWS();
    if (foundCount === cfg.words.length) {
      const chapterIndex = state.currentChapter;
      if (state.revealedCounts[chapterIndex] >= parsedParagraphs[chapterIndex].totalKeys) {
        state.currentChapter++;
        saveState();
        renderLetter();
        loadCurrentStage();
      } else {
        advanceChapterWords(1);
      }
    }
  }

  // ==========================================
  // MINI-GAME 3: MINI BLOCK BLAST (6x6)
  // ==========================================
  function buildBlockBlastGame(cfg) {
    const N = 6;
    const board = Array.from({ length: N }, () => Array(N).fill(0));
    // Pre-fill almost complete rows so clearing is fast & satisfying
    for (let c = 0; c < 4; c++) board[2][c] = 1;
    for (let c = 1; c < 5; c++) board[4][c] = 1;

    const shapes = [
      [[1, 1]],
      [[1], [1]],
      [[1, 1, 1]],
      [[1, 1], [1, 0]],
      [[1]]
    ];
    let tray = [shapes[0], shapes[1], shapes[2]];
    let activeIdx = 0;
    let linesCleared = 0;

    miniGoalText.textContent = `Lines Cleared: 0 / ${cfg.goal}`;

    function renderBB() {
      let boardHtml = '';
      for (let r = 0; r < N; r++) {
        for (let c = 0; c < N; c++) {
          boardHtml += `<div class="bb-cell ${board[r][c] ? 'filled' : ''}" data-r="${r}" data-c="${c}"></div>`;
        }
      }

      const trayHtml = tray.map((shape, idx) => {
        if (!shape) return '';
        const cols = shape[0].length;
        const blocks = shape.flat().map((v) =>
          `<div class="${v ? 'bb-mini-block' : 'bb-mini-empty'}"></div>`
        ).join('');
        return `<div class="bb-piece ${idx === activeIdx ? 'active-piece' : ''}" style="grid-template-columns: repeat(${cols}, 16px)" data-idx="${idx}">${blocks}</div>`;
      }).join('');

      miniStage.innerHTML = `
        <div class="bb-board">${boardHtml}</div>
        <div class="bb-tray">${trayHtml}</div>
      `;

      miniStage.querySelectorAll('.bb-piece').forEach((el) => {
        el.addEventListener('click', () => {
          activeIdx = parseInt(el.dataset.idx, 10);
          renderBB();
        });
      });

      miniStage.querySelectorAll('.bb-cell').forEach((cell) => {
        cell.addEventListener('click', () => {
          const r0 = parseInt(cell.dataset.r, 10);
          const c0 = parseInt(cell.dataset.c, 10);
          placeShape(r0, c0);
        });
      });
    }

    function placeShape(r0, c0) {
      const shape = tray[activeIdx];
      if (!shape) return;
      for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[0].length; c++) {
          if (shape[r][c]) {
            if (r0 + r >= N || c0 + c >= N || board[r0 + r][c0 + c]) return;
          }
        }
      }
      for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[0].length; c++) {
          if (shape[r][c]) board[r0 + r][c0 + c] = 1;
        }
      }

      // Check full rows & cols
      let clearedNow = 0;
      for (let r = 0; r < N; r++) {
        if (board[r].every((v) => v === 1)) {
          board[r].fill(0);
          clearedNow++;
        }
      }
      for (let c = 0; c < N; c++) {
        if (board.every((row) => row[c] === 1)) {
          for (let r = 0; r < N; r++) board[r][c] = 0;
          clearedNow++;
        }
      }

      tray[activeIdx] = shapes[Math.floor(Math.random() * shapes.length)];
      if (clearedNow > 0) {
        linesCleared += clearedNow;
        miniGoalText.textContent = `Lines Cleared: ${Math.min(linesCleared, cfg.goal)} / ${cfg.goal}`;
        advanceChapterWords(Math.min(1, linesCleared / cfg.goal));
      }
      renderBB();
    }

    hintCallback = () => {
      linesCleared++;
      miniGoalText.textContent = `Lines Cleared: ${Math.min(linesCleared, cfg.goal)} / ${cfg.goal}`;
      advanceChapterWords(Math.min(1, linesCleared / cfg.goal));
    };

    renderBB();
  }

  // ==========================================
  // MINI-GAME 4: SWAP JIGSAW (3x3 OR 4x4 FINALE)
  // ==========================================
  function buildMiniJigsawGame(cfg, isFinale = false) {
    const size = cfg.size;
    const total = size * size;
    const imgUrl = isFinale ? 'assets/finale-kiss.jpg' : 'assets/arcade-city-background.png';
    const boardPx = isFinale ? 300 : 252;
    const tilePx = boardPx / size;

    let order = Array.from({ length: total }, (_, i) => i);
    // Shuffle
    for (let i = total - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    if (order.every((v, i) => v === i)) [order[0], order[1]] = [order[1], order[0]];

    let selectedSlot = null;

    function updateJigsawStatus() {
      const correctCount = order.filter((val, idx) => val === idx).length;
      miniGoalText.textContent = `Tiles Locked: ${correctCount} / ${total}`;
      if (!isFinale) {
        advanceChapterWords(correctCount / total);
      } else if (correctCount === total) {
        playSong();
        state.finaleDone = true;
        saveState();
        setTimeout(showFinaleKeepsake, 700);
      }
    }

    function renderJigsaw() {
      let tilesHtml = '';
      order.forEach((pieceIdx, slotIdx) => {
        const origR = Math.floor(pieceIdx / size);
        const origC = pieceIdx % size;
        const isLocked = pieceIdx === slotIdx;
        const isSel = selectedSlot === slotIdx;
        tilesHtml += `
          <div class="jigsaw-tile ${isLocked ? 'locked-tile' : ''} ${isSel ? 'selected-tile' : ''}"
               data-slot="${slotIdx}"
               style="
                 width:${tilePx}px;
                 height:${tilePx}px;
                 background-image:url('${imgUrl}');
                 background-size:${boardPx}px ${boardPx}px;
                 background-position:-${origC * tilePx}px -${origR * tilePx}px;
               ">
          </div>`;
      });

      miniStage.innerHTML = `<div class="jigsaw-grid" style="grid-template-columns: repeat(${size}, ${tilePx}px)">${tilesHtml}</div>`;

      miniStage.querySelectorAll('.jigsaw-tile').forEach((tile) => {
        tile.addEventListener('click', () => {
          const slot = parseInt(tile.dataset.slot, 10);
          if (order[slot] === slot) return;
          if (selectedSlot === null) {
            selectedSlot = slot;
          } else if (selectedSlot === slot) {
            selectedSlot = null;
          } else {
            [order[selectedSlot], order[slot]] = [order[slot], order[selectedSlot]];
            selectedSlot = null;
            updateJigsawStatus();
          }
          renderJigsaw();
        });
      });
    }

    hintCallback = () => {
      const wrongSlot = order.findIndex((val, idx) => val !== idx);
      if (wrongSlot !== -1) {
        const rightPos = order.indexOf(wrongSlot);
        [order[wrongSlot], order[rightPos]] = [order[rightPos], order[wrongSlot]];
        selectedSlot = null;
        updateJigsawStatus();
        renderJigsaw();
      }
    };

    updateJigsawStatus();
    renderJigsaw();
  }

  // ==========================================
  // MINI-GAME: GUESS THE WORD FROM ITS CLUE
  // ==========================================
  function buildGuessWordGame(cfg) {
    let solved = 0;
    let clueTimer = null;
    let hintShown = false;
    miniStage.innerHTML = `
      <section class="guessword-card">
        <div class="guessword-count"></div>
        <p class="guessword-clue"></p>
        <form class="guessword-form">
          <label for="guessWordInput">Your guess</label>
          <div class="guessword-entry">
            <input id="guessWordInput" type="text" autocomplete="off" autocapitalize="none" spellcheck="false" />
            <button type="submit" class="pixel-btn gold-btn">Guess</button>
          </div>
        </form>
        <p class="guessword-feedback" role="status">Read the clue and type your answer.</p>
      </section>
    `;

    const count = miniStage.querySelector('.guessword-count');
    const clue = miniStage.querySelector('.guessword-clue');
    const form = miniStage.querySelector('.guessword-form');
    const input = miniStage.querySelector('#guessWordInput');
    const submit = form.querySelector('button');
    const feedback = miniStage.querySelector('.guessword-feedback');

    function showClue() {
      if (solved >= cfg.clues.length) {
        count.textContent = 'All clues solved!';
        clue.textContent = 'You found every word.';
        feedback.textContent = 'Chapter unlocked!';
        feedback.classList.add('is-good');
        input.disabled = true;
        submit.disabled = true;
        return;
      }

      const entry = cfg.clues[solved];
      count.textContent = `CLUE ${solved + 1} OF ${cfg.clues.length} · ${entry.word.length} LETTERS`;
      clue.textContent = entry.clue;
      input.value = '';
      input.disabled = false;
      submit.disabled = false;
      feedback.textContent = 'Read the clue and type your answer.';
      feedback.classList.remove('is-good', 'is-missed');
      hintShown = false;
      input.focus();
    }

    miniGoalText.textContent = `Words solved: 0 / ${cfg.clues.length}`;
    showClue();

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (solved >= cfg.clues.length) return;
      const guess = input.value.trim().replace(/\s+/g, ' ').toUpperCase();
      const answer = cfg.clues[solved].word.toUpperCase();
      if (guess !== answer) {
        feedback.textContent = 'Not quite—try another guess.';
        feedback.classList.remove('is-good');
        feedback.classList.add('is-missed');
        input.select();
        return;
      }

      solved++;
      miniGoalText.textContent = `Words solved: ${solved} / ${cfg.clues.length}`;
      feedback.textContent = 'That’s right! Nice guessing.';
      feedback.classList.remove('is-missed');
      feedback.classList.add('is-good');
      input.disabled = true;
      submit.disabled = true;
      advanceChapterWords(solved / cfg.clues.length);
      if (clueTimer) clearTimeout(clueTimer);
      clueTimer = setTimeout(showClue, solved < cfg.clues.length ? 650 : 0);
      activeIntervals.push(clueTimer);
    });

    hintCallback = () => {
      if (solved >= cfg.clues.length || hintShown) return;
      hintShown = true;
      feedback.textContent = `Hint: starts with “${cfg.clues[solved].word[0]}”.`;
      feedback.classList.remove('is-missed');
      feedback.classList.add('is-good');
      input.focus();
    };
  }

  // ==========================================
  // GRAND FINALE: KLIMT 4x4 JIGSAW & KEEPSAKE
  // ==========================================
  function launchFinaleKlimtJigsaw() {
    miniGameType.textContent = 'GRAND FINALE';
    miniGameTitle.textContent = 'The Final Piece';
    puzzleInstruction.textContent = 'Swap the tiles to complete our picture and unlock your keepsake!';
    buildMiniJigsawGame({ size: 4 }, true);
  }

  function showFinaleKeepsake() {
    workspace.classList.add('hidden');
    finaleKeepsake.classList.remove('hidden');

    let fullHtml = `<div class="full-letter-body"><p class="letter-opening"><strong>Love,</strong></p>`;
    LETTER_PARAGRAPHS.forEach((p, idx) => {
      if (idx === 11) {
        const parts = p.split('\n\n');
        fullHtml += `<p class="finale-preview">${parts[0]}</p><p class="finale-preview"><strong>${parts[1]}</strong></p>`;
      } else {
        fullHtml += `<p>${p}</p>`;
      }
    });
    fullHtml += '</div>';
    fullLetterCopy.classList.remove('show-all');
    fullLetterCopy.innerHTML = `
      <button class="pixel-btn letter-view-toggle" id="finaleLetterToggle" type="button" aria-expanded="false">
        SHOW FULL LETTER
      </button>
      ${fullHtml}
    `;
  }

  hintBtn.addEventListener('click', () => {
    if (hintCallback) hintCallback();
  });

  resetMiniBtn.addEventListener('click', () => {
    const cfg = CHAPTER_CONFIG[state.currentChapter];
    if (cfg && cfg.type === 'wordsearch' && state.wordSearchProgress) {
      delete state.wordSearchProgress[String(state.currentChapter)];
      saveState();
    }
    loadCurrentStage();
  });

  replayJigsawBtn.addEventListener('click', () => {
    finaleKeepsake.classList.add('hidden');
    workspace.classList.remove('hidden');
    launchFinaleKlimtJigsaw();
  });

  function initView() {
    if (state.sealBroken) {
      waxSealOverlay.classList.add('hidden');
    } else {
      waxSealOverlay.classList.remove('hidden');
    }

    if (state.finaleDone) {
      showFinaleKeepsake();
      playSong();
      return;
    }

    finaleKeepsake.classList.add('hidden');
    workspace.classList.remove('hidden');
    renderLetter();
    if (
      state.currentChapter >= parsedParagraphs.length ||
      state.revealedCounts[parsedParagraphs.length - 1] >= parsedParagraphs[parsedParagraphs.length - 1].totalKeys
    ) {
      playSong();
    }
    loadCurrentStage();
  }

  initView();
})();