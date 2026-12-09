(() => {
  const GRID_SIZE = 64;
  const OUTPUT_SIZE = 64;
  const CELL_COUNT = GRID_SIZE * GRID_SIZE;
  const MAX_COLORS = 8;
  const MIN_ZOOM = 4;
  const MAX_ZOOM = 24;
  const ASSET_DIRECTORY = 'assets/color-by-number/';

  const galleryScreen = document.getElementById('cbn-gallery-screen');
  const gameScreen = document.getElementById('cbn-game-screen');
  const galleryStatus = document.getElementById('cbn-gallery-status');
  const levelGrid = document.getElementById('cbn-level-grid');
  const completionSummary = document.getElementById('cbn-completion-summary');
  const pictureNumber = document.getElementById('cbn-picture-number');
  const pictureTitle = document.getElementById('cbn-picture-title');
  const cellCount = document.getElementById('cbn-cell-count');
  const progressFill = document.getElementById('cbn-progress-fill');
  const board = document.getElementById('cbn-board');
  const boardViewport = document.getElementById('cbn-board-viewport');
  const zoomLabel = document.getElementById('cbn-zoom-label');
  const zoomOutButton = document.getElementById('cbn-zoom-out-btn');
  const zoomInButton = document.getElementById('cbn-zoom-in-btn');
  const fitZoomButton = document.getElementById('cbn-fit-zoom-btn');
  const zoomResetButton = document.getElementById('cbn-zoom-reset-btn');
  const drawModeButton = document.getElementById('cbn-draw-mode-btn');
  const boardHint = document.querySelector('.cbn-board-hint');
  const palettePanel = document.getElementById('cbn-palette');
  const feedback = document.getElementById('cbn-feedback');
  const finishedPanel = document.getElementById('cbn-finished-panel');
  const revealedImage = document.getElementById('cbn-revealed-image');
  const backButton = document.getElementById('cbn-back-btn');
  const resetButton = document.getElementById('cbn-reset-btn');
  const nextButton = document.getElementById('cbn-next-btn');

  let puzzles = [];
  let progress = loadProgress();
  let activePuzzle = null;
  let colorAssignments = [];
  let palette = [];
  let filledCells = [];
  let coloredCount = 0;
  let selectedColor = 0;
  let selectedCell = 0;
  let wrongCell = -1;
  let currentZoom = defaultZoom();
  let fitMode = false;
  let drawMode = true;
  let isDrawing = false;
  let lastPointerCell = -1;
  let boardContext = board.getContext('2d');

  Arcade.initTopBar({ title: 'Color by Number', showHome: true });

  function loadProgress() {
    const saved = Arcade.loadData('cbn_progress_64', {});
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  }

  function defaultZoom() {
    return window.matchMedia('(max-width: 700px)').matches ? 16 : 12;
  }

  function encodeFilledCells(cells) {
    const bytes = new Uint8Array(Math.ceil(cells.length / 8));
    cells.forEach((filled, index) => {
      if (filled) bytes[Math.floor(index / 8)] |= 1 << (index % 8);
    });

    let binary = '';
    bytes.forEach((byte) => {
      binary += String.fromCharCode(byte);
    });
    return btoa(binary);
  }

  function decodeFilledCells(encoded) {
    if (typeof encoded !== 'string') return null;

    try {
      const binary = atob(encoded);
      if (binary.length !== Math.ceil(CELL_COUNT / 8)) return null;
      const cells = Array(CELL_COUNT);
      for (let index = 0; index < CELL_COUNT; index++) {
        const byte = binary.charCodeAt(Math.floor(index / 8));
        cells[index] = (byte & (1 << (index % 8))) !== 0;
      }
      return cells;
    } catch (error) {
      console.warn('[Color by Number] Could not decode saved tile progress.', error);
      return null;
    }
  }

  function setGalleryStatus(message, isError = false) {
    galleryStatus.textContent = message;
    galleryStatus.classList.toggle('is-error', isError);
  }

  function validateManifest(data) {
    if (!data || !Array.isArray(data.puzzles) || data.puzzles.length !== 10) {
      throw new Error('The manifest must contain exactly 10 puzzles.');
    }

    const ids = new Set();
    return data.puzzles.map((entry, index) => {
      if (!entry || typeof entry.id !== 'string' || typeof entry.title !== 'string' || typeof entry.file !== 'string') {
        throw new Error(`Picture ${index + 1} needs an id, title, and filename.`);
      }
      if (!/^[a-z0-9][a-z0-9-]*$/i.test(entry.id) || ids.has(entry.id)) {
        throw new Error(`Picture ${index + 1} has an invalid or repeated id.`);
      }
      if (!/^[\w.-]+\.(png|jpe?g|webp)$/i.test(entry.file)) {
        throw new Error(`Picture ${index + 1} needs a simple PNG, JPG, or WebP filename.`);
      }

      ids.add(entry.id);
      return {
        id: entry.id,
        title: entry.title,
        file: entry.file,
        url: new URL(entry.file, new URL(ASSET_DIRECTORY, document.baseURI)).href,
        available: false
      };
    });
  }

  async function checkImageFile(puzzle) {
    const response = await fetch(puzzle.url, { method: 'HEAD' });
    return response.ok;
  }

  async function loadManifest() {
    setGalleryStatus('Checking the 10 picture files…');
    try {
      const response = await fetch(`${ASSET_DIRECTORY}manifest.json`, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`Could not load the picture manifest (${response.status}).`);
      }

      const data = await response.json();
      puzzles = validateManifest(data);
      const availability = await Promise.all(puzzles.map(checkImageFile));
      puzzles.forEach((puzzle, index) => {
        puzzle.available = availability[index];
      });

      const availableCount = puzzles.filter((puzzle) => puzzle.available).length;
      if (availableCount === 0) {
        setGalleryStatus('No pictures found yet. Add the 10 image files listed in assets/color-by-number/manifest.json.');
      } else if (availableCount < puzzles.length) {
        setGalleryStatus(`${availableCount} of 10 pictures are ready. Missing files are listed on their cards.`);
      } else {
        setGalleryStatus('All 10 pictures are ready. Pick one to start coloring!');
      }
      renderGallery();
      updateCompletionSummary();
    } catch (error) {
      setGalleryStatus(`Could not load the picture list. Use a local web server and check the manifest: ${error.message}`, true);
    }
  }

  function updateCompletionSummary() {
    const completed = Object.values(progress).filter((entry) => entry && entry.completed).length;
    completionSummary.textContent = `${Math.min(completed, 10)} / 10 pictures colored`;
  }

  function renderGallery() {
    levelGrid.replaceChildren();

    puzzles.forEach((puzzle, index) => {
      const saved = progress[puzzle.id];
      const card = document.createElement('article');
      card.className = 'cbn-picture-card';
      if (saved && saved.completed) card.classList.add('is-complete');
      if (!puzzle.available) card.classList.add('is-missing');

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cbn-open-picture';
      button.disabled = !puzzle.available;
      button.textContent = `${String(index + 1).padStart(2, '0')} · ${puzzle.title}`;
      if (puzzle.available) {
        button.addEventListener('click', () => {
          openPuzzle(puzzle).catch((error) => {
            setGalleryStatus(`Could not open ${puzzle.file}: ${error.message}`, true);
          });
        });
      }

      const status = document.createElement('p');
      status.className = 'cbn-picture-status';
      if (!puzzle.available) {
        status.textContent = `Add ${puzzle.file} to assets/color-by-number/.`;
      } else if (saved && saved.completed) {
        status.textContent = 'Completed ✓';
      } else if (saved && Number.isInteger(saved.coloredCount)) {
        status.textContent = `${saved.coloredCount.toLocaleString()} / ${CELL_COUNT.toLocaleString()} pixels colored`;
      } else {
        status.textContent = '64 × 64 · up to 8 colors';
      }

      card.append(button, status);
      levelGrid.appendChild(card);
    });
  }

  function loadImage(url) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('The image could not be decoded.'));
      image.src = url;
    });
  }

  function getColorRanges(colors) {
    const ranges = [0, 0, 0];
    if (!colors.length) return ranges;

    for (let channel = 0; channel < 3; channel++) {
      let minimum = 255;
      let maximum = 0;
      colors.forEach((color) => {
        minimum = Math.min(minimum, color[channel]);
        maximum = Math.max(maximum, color[channel]);
      });
      ranges[channel] = maximum - minimum;
    }
    return ranges;
  }

  function medianCut(colors) {
    const boxes = [colors.slice()];

    while (boxes.length < MAX_COLORS) {
      let splitIndex = -1;
      let splitChannel = 0;
      let largestRange = 0;

      boxes.forEach((box, index) => {
        if (box.length < 2) return;
        const ranges = getColorRanges(box);
        const channel = ranges.indexOf(Math.max(...ranges));
        if (ranges[channel] > largestRange) {
          largestRange = ranges[channel];
          splitIndex = index;
          splitChannel = channel;
        }
      });

      if (splitIndex < 0 || largestRange === 0) break;

      const box = boxes[splitIndex].slice().sort((a, b) => a[splitChannel] - b[splitChannel]);
      const middle = Math.ceil(box.length / 2);
      boxes.splice(splitIndex, 1, box.slice(0, middle), box.slice(middle));
    }

    return boxes.map((box) => {
      const average = [0, 0, 0];
      box.forEach((color) => {
        average[0] += color[0];
        average[1] += color[1];
        average[2] += color[2];
      });
      return average.map((channel) => Math.round(channel / box.length));
    }).sort((a, b) => luminance(a) - luminance(b));
  }

  function luminance(color) {
    return color[0] * 0.2126 + color[1] * 0.7152 + color[2] * 0.0722;
  }

  function colorDistance(first, second) {
    const red = first[0] - second[0];
    const green = first[1] - second[1];
    const blue = first[2] - second[2];
    return red * red + green * green + blue * blue;
  }

  function toHex(color) {
    return `#${color.map((channel) => channel.toString(16).padStart(2, '0')).join('')}`;
  }

  function getPuzzleSignature(colors, assignments) {
    let firstHash = 2166136261;
    let secondHash = 2246822519;
    assignments.forEach((colorIndex, index) => {
      firstHash = Math.imul(firstHash ^ colorIndex, 16777619);
      secondHash = Math.imul(secondHash ^ (colorIndex + index), 3266489917);
    });
    return `${colors.map(toHex).join(',')}|${(firstHash >>> 0).toString(16)}${(secondHash >>> 0).toString(16)}`;
  }

  function createPixelPuzzle(image) {
    const sampleCanvas = document.createElement('canvas');
    sampleCanvas.width = GRID_SIZE;
    sampleCanvas.height = GRID_SIZE;
    const context = sampleCanvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('This browser could not create an image canvas.');

    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, GRID_SIZE, GRID_SIZE);
    const scale = Math.max(GRID_SIZE / image.naturalWidth, GRID_SIZE / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    context.imageSmoothingEnabled = false;
    context.drawImage(image, (GRID_SIZE - width) / 2, (GRID_SIZE - height) / 2, width, height);

    const imageData = context.getImageData(0, 0, GRID_SIZE, GRID_SIZE);
    const sourceColors = [];
    for (let index = 0; index < CELL_COUNT; index++) {
      const offset = index * 4;
      sourceColors.push([
        imageData.data[offset],
        imageData.data[offset + 1],
        imageData.data[offset + 2]
      ]);
    }

    const reducedPalette = medianCut(sourceColors);
    const assignments = sourceColors.map((color) => {
      let nearestIndex = 0;
      let nearestDistance = Infinity;
      reducedPalette.forEach((paletteColor, index) => {
        const distance = colorDistance(color, paletteColor);
        if (distance < nearestDistance) {
          nearestDistance = distance;
          nearestIndex = index;
        }
      });
      return nearestIndex;
    });

    return {
      palette: reducedPalette,
      assignments,
      signature: getPuzzleSignature(reducedPalette, assignments)
    };
  }

  async function openPuzzle(puzzle) {
    galleryStatus.textContent = `Preparing ${puzzle.title}…`;
    const image = await loadImage(puzzle.url);
    const generated = createPixelPuzzle(image);
    activePuzzle = { ...puzzle, signature: generated.signature };
    colorAssignments = generated.assignments;
    palette = generated.palette;
    selectedColor = 0;

    const saved = progress[puzzle.id];
    const savedCells = saved && saved.signature === activePuzzle.signature ? decodeFilledCells(saved.filled) : null;
    if (savedCells) {
      filledCells = savedCells;
      coloredCount = filledCells.filter(Boolean).length;
    } else {
      filledCells = Array(CELL_COUNT).fill(false);
      coloredCount = 0;
    }
    selectedCell = 0;
    wrongCell = -1;

    pictureNumber.textContent = `PICTURE ${puzzles.indexOf(puzzle) + 1} OF 10 · 64 × 64`;
    pictureTitle.textContent = puzzle.title;
    feedback.textContent = 'Select a color to begin.';
    finishedPanel.classList.add('hidden');
    renderPalette();
    renderBoard();
    updatePuzzleProgress();
    galleryScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');

    if (coloredCount === CELL_COUNT) {
      showCompletedPicture(false);
    }
  }

  function renderPalette() {
    palettePanel.replaceChildren();
    palette.forEach((color, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'cbn-color-button';
      button.classList.toggle('is-selected', index === selectedColor);
      button.setAttribute('aria-pressed', String(index === selectedColor));
      button.setAttribute('aria-label', `Select color ${index + 1}`);

      const number = document.createElement('span');
      number.textContent = String(index + 1);
      const swatch = document.createElement('span');
      swatch.className = 'cbn-color-swatch';
      swatch.style.backgroundColor = toHex(color);
      button.append(number, swatch);
      button.addEventListener('click', () => {
        selectedColor = index;
        renderPalette();
        feedback.textContent = `Color ${index + 1} selected. Tap or drag across pixels marked ${index + 1}.`;
      });
      palettePanel.appendChild(button);
    });
  }

  function renderBoard() {
    board.width = GRID_SIZE * currentZoom;
    board.height = GRID_SIZE * currentZoom;
    board.style.width = `${board.width}px`;
    board.style.height = `${board.height}px`;
    board.setAttribute('aria-label', `${GRID_SIZE} by ${GRID_SIZE} color by number grid. Use arrow keys to move and Enter to color a pixel.`);
    boardContext = board.getContext('2d');
    boardViewport.classList.toggle('is-fit', fitMode);
    board.classList.toggle('is-pan-mode', !drawMode);
    board.style.touchAction = drawMode ? 'none' : 'pan-x pan-y';
    zoomLabel.textContent = `${currentZoom}×`;
    zoomOutButton.disabled = currentZoom <= MIN_ZOOM;
    zoomInButton.disabled = currentZoom >= MAX_ZOOM;

    if (!boardContext) throw new Error('This browser could not draw the color grid.');
    boardContext.fillStyle = '#1f1740';
    boardContext.fillRect(0, 0, board.width, board.height);
    boardContext.textAlign = 'center';
    boardContext.textBaseline = 'middle';
    boardContext.font = `700 ${Math.max(4, Math.floor(currentZoom * 0.85))}px system-ui, sans-serif`;
    for (let index = 0; index < CELL_COUNT; index++) {
      drawCell(index);
    }
  }

  function drawCell(index) {
    const column = index % GRID_SIZE;
    const row = Math.floor(index / GRID_SIZE);
    const left = column * currentZoom;
    const top = row * currentZoom;
    const colorIndex = colorAssignments[index];
    const inset = fitMode ? 0 : 1;
    boardContext.fillStyle = filledCells[index] ? toHex(palette[colorIndex]) : '#fffdf7';
    boardContext.fillRect(left + inset, top + inset, currentZoom - inset * 2, currentZoom - inset * 2);

    if (!filledCells[index]) {
      boardContext.fillStyle = '#1f1740';
      boardContext.fillText(String(colorIndex + 1), left + currentZoom / 2, top + currentZoom / 2);
    }

    if (fitMode) {
      boardContext.lineWidth = 0.5;
      boardContext.strokeStyle = '#c9c1b2';
      boardContext.strokeRect(left + 0.25, top + 0.25, currentZoom - 0.5, currentZoom - 0.5);
    }

    if (index === selectedCell || index === wrongCell) {
      boardContext.lineWidth = Math.max(2, Math.floor(currentZoom / 8));
      boardContext.strokeStyle = index === wrongCell ? '#b0393f' : '#594fa3';
      boardContext.strokeRect(left + 2, top + 2, currentZoom - 4, currentZoom - 4);
    }
  }

  function changeZoom(zoom) {
    fitMode = false;
    currentZoom = Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom));
    renderBoard();
    scrollToSelectedCell();
  }

  function fitZoomToView() {
    const availableWidth = boardViewport.clientWidth - 4;
    const availableHeight = boardViewport.clientHeight - 4;
    fitMode = true;
    currentZoom = Math.max(1, Math.min(MAX_ZOOM, Math.floor(Math.min(
      availableWidth / GRID_SIZE,
      availableHeight / GRID_SIZE
    ))));
    renderBoard();
    boardViewport.scrollLeft = 0;
    boardViewport.scrollTop = 0;
  }

  function scrollToSelectedCell() {
    const left = (selectedCell % GRID_SIZE) * currentZoom;
    const top = Math.floor(selectedCell / GRID_SIZE) * currentZoom;
    if (left < boardViewport.scrollLeft) boardViewport.scrollLeft = left;
    else if (left + currentZoom > boardViewport.scrollLeft + boardViewport.clientWidth) {
      boardViewport.scrollLeft = left + currentZoom - boardViewport.clientWidth;
    }
    if (top < boardViewport.scrollTop) boardViewport.scrollTop = top;
    else if (top + currentZoom > boardViewport.scrollTop + boardViewport.clientHeight) {
      boardViewport.scrollTop = top + currentZoom - boardViewport.clientHeight;
    }
  }

  function handleBoardPointerDown(event) {
    if (!drawMode || !activePuzzle || event.button > 0) return;
    const index = getCellAtPointer(event);
    if (index < 0) return;

    event.preventDefault();
    isDrawing = true;
    lastPointerCell = -1;
    board.setPointerCapture(event.pointerId);
    drawPointerCell(index);
  }

  function getCellAtPointer(event) {
    const bounds = board.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * board.width / bounds.width;
    const y = (event.clientY - bounds.top) * board.height / bounds.height;
    const column = Math.floor(x / currentZoom);
    const row = Math.floor(y / currentZoom);
    if (column < 0 || column >= GRID_SIZE || row < 0 || row >= GRID_SIZE) return -1;
    return row * GRID_SIZE + column;
  }

  function drawPointerCell(index) {
    if (index === lastPointerCell) return;
    if (lastPointerCell < 0) {
      selectAndPaintCell(index);
      lastPointerCell = index;
      return;
    }

    let x = lastPointerCell % GRID_SIZE;
    let y = Math.floor(lastPointerCell / GRID_SIZE);
    const endX = index % GRID_SIZE;
    const endY = Math.floor(index / GRID_SIZE);
    const dx = Math.abs(endX - x);
    const stepX = x < endX ? 1 : -1;
    const dy = -Math.abs(endY - y);
    const stepY = y < endY ? 1 : -1;
    let error = dx + dy;

    while (true) {
      selectAndPaintCell(y * GRID_SIZE + x);
      if (x === endX && y === endY) break;
      const doubledError = 2 * error;
      if (doubledError >= dy) {
        error += dy;
        x += stepX;
      }
      if (doubledError <= dx) {
        error += dx;
        y += stepY;
      }
    }
    lastPointerCell = index;
  }

  function selectAndPaintCell(index) {
    const previousCell = selectedCell;
    selectedCell = index;
    wrongCell = -1;
    if (previousCell !== selectedCell) drawCell(previousCell);
    drawCell(selectedCell);
    paintCell(selectedCell);
  }

  function handleBoardPointerMove(event) {
    if (!isDrawing || !drawMode) return;
    event.preventDefault();
    const index = getCellAtPointer(event);
    if (index >= 0) drawPointerCell(index);
    else lastPointerCell = -1;
  }

  function stopDrawing(event) {
    isDrawing = false;
    lastPointerCell = -1;
    if (board.hasPointerCapture(event.pointerId)) {
      board.releasePointerCapture(event.pointerId);
    }
  }

  function setDrawMode(enabled) {
    drawMode = enabled;
    isDrawing = false;
    lastPointerCell = -1;
    board.classList.toggle('is-pan-mode', !drawMode);
    board.style.touchAction = drawMode ? 'none' : 'pan-x pan-y';
    drawModeButton.textContent = drawMode ? 'Pan Grid' : 'Draw Mode';
    drawModeButton.setAttribute('aria-pressed', String(drawMode));
    drawModeButton.setAttribute('aria-label', drawMode ? 'Switch to pan mode' : 'Switch to drawing mode');
    boardHint.textContent = drawMode
      ? 'Drag across matching pixels to color them. Switch to Pan Grid to scroll.'
      : 'Pan mode is on. Drag the grid to move it, or switch back to Draw Mode.';
    feedback.textContent = drawMode
      ? 'Drag across matching pixels to color them.'
      : 'Pan mode is on. Drag the grid to move it.';
  }

  function handleBoardKeydown(event) {
    const row = Math.floor(selectedCell / GRID_SIZE);
    const column = selectedCell % GRID_SIZE;
    let targetIndex = selectedCell;
    if (event.key === 'ArrowUp' && row > 0) targetIndex -= GRID_SIZE;
    else if (event.key === 'ArrowDown' && row < GRID_SIZE - 1) targetIndex += GRID_SIZE;
    else if (event.key === 'ArrowLeft' && column > 0) targetIndex -= 1;
    else if (event.key === 'ArrowRight' && column < GRID_SIZE - 1) targetIndex += 1;
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      paintCell(selectedCell);
      return;
    } else {
      return;
    }

    event.preventDefault();
    const previousCell = selectedCell;
    selectedCell = targetIndex;
    drawCell(previousCell);
    drawCell(selectedCell);
    scrollToSelectedCell();
  }

  function paintCell(index) {
    if (filledCells[index]) return;

    const colorIndex = colorAssignments[index];
    if (colorIndex !== selectedColor) {
      feedback.textContent = `That pixel needs color ${colorIndex + 1}.`;
      wrongCell = index;
      drawCell(index);
      window.setTimeout(() => {
        if (wrongCell === index) {
          wrongCell = -1;
          drawCell(index);
        }
      }, 350);
      return;
    }

    const wasCompleted = Boolean(progress[activePuzzle.id] && progress[activePuzzle.id].completed);
    filledCells[index] = true;
    coloredCount++;
    wrongCell = -1;
    drawCell(index);
    updatePuzzleProgress();

    if (coloredCount === CELL_COUNT) {
      persistProgress();
      showCompletedPicture(!wasCompleted);
    } else {
      feedback.textContent = 'Nice! Keep filling matching numbers.';
      persistProgress();
    }
  }

  function updatePuzzleProgress() {
    const percentage = (coloredCount / CELL_COUNT) * 100;
    cellCount.textContent = `${coloredCount.toLocaleString()} / ${CELL_COUNT.toLocaleString()}`;
    progressFill.style.width = `${percentage}%`;
  }

  function persistProgress() {
    const completed = coloredCount === CELL_COUNT;
    progress[activePuzzle.id] = {
      signature: activePuzzle.signature,
      filled: encodeFilledCells(filledCells),
      coloredCount,
      completed
    };
    if (!Arcade.saveData('cbn_progress_64', progress)) {
      feedback.textContent = 'Progress could not be saved in this browser.';
    }
    updateCompletionSummary();
  }

  function drawCompletedImage() {
    const context = revealedImage.getContext('2d');
    if (!context) throw new Error('This browser could not draw the completed picture.');
    context.imageSmoothingEnabled = false;
    context.clearRect(0, 0, OUTPUT_SIZE, OUTPUT_SIZE);

    colorAssignments.forEach((colorIndex, index) => {
      context.fillStyle = toHex(palette[colorIndex]);
      context.fillRect(
        (index % GRID_SIZE) * (OUTPUT_SIZE / GRID_SIZE),
        Math.floor(index / GRID_SIZE) * (OUTPUT_SIZE / GRID_SIZE),
        OUTPUT_SIZE / GRID_SIZE,
        OUTPUT_SIZE / GRID_SIZE
      );
    });
  }

  function showCompletedPicture(celebrate) {
    drawCompletedImage();
    finishedPanel.classList.remove('hidden');
    feedback.textContent = `All ${CELL_COUNT.toLocaleString()} pixels are colored!`;
    if (celebrate) Arcade.launchConfetti();

    const currentIndex = puzzles.indexOf(activePuzzle);
    const nextPuzzle = puzzles.slice(currentIndex + 1).find((puzzle) => puzzle.available);
    nextButton.classList.toggle('hidden', !nextPuzzle);
    nextButton.onclick = nextPuzzle ? () => openPuzzle(nextPuzzle).catch((error) => {
      feedback.textContent = `Could not open ${nextPuzzle.file}: ${error.message}`;
    }) : null;
  }

  function resetPuzzle() {
    if (!activePuzzle) return;
    filledCells = Array(CELL_COUNT).fill(false);
    coloredCount = 0;
    selectedCell = 0;
    wrongCell = -1;
    finishedPanel.classList.add('hidden');
    renderBoard();
    updatePuzzleProgress();
    feedback.textContent = 'Picture reset. Choose a color number to begin again.';
    persistProgress();
  }

  function returnToGallery() {
    if (activePuzzle) persistProgress();
    progress = loadProgress();
    activePuzzle = null;
    gameScreen.classList.add('hidden');
    galleryScreen.classList.remove('hidden');
    renderGallery();
    updateCompletionSummary();
  }

  board.addEventListener('pointerdown', handleBoardPointerDown);
  board.addEventListener('pointermove', handleBoardPointerMove);
  board.addEventListener('pointerup', stopDrawing);
  board.addEventListener('pointercancel', stopDrawing);
  board.addEventListener('lostpointercapture', stopDrawing);
  board.addEventListener('keydown', handleBoardKeydown);
  window.addEventListener('pagehide', () => {
    if (activePuzzle) persistProgress();
  });
  zoomOutButton.addEventListener('click', () => changeZoom(currentZoom - 2));
  zoomInButton.addEventListener('click', () => changeZoom(currentZoom + 2));
  fitZoomButton.addEventListener('click', fitZoomToView);
  zoomResetButton.addEventListener('click', () => changeZoom(defaultZoom()));
  drawModeButton.addEventListener('click', () => setDrawMode(!drawMode));
  backButton.addEventListener('click', returnToGallery);
  resetButton.addEventListener('click', resetPuzzle);
  setDrawMode(true);

  window.addEventListener('arcade:playerchange', () => {
    progress = loadProgress();
    if (activePuzzle) {
      const selectedPuzzle = puzzles.find((puzzle) => puzzle.id === activePuzzle.id);
      if (selectedPuzzle) {
        openPuzzle(selectedPuzzle).catch((error) => {
          feedback.textContent = `Could not reload ${selectedPuzzle.file}: ${error.message}`;
        });
      }
    } else {
      renderGallery();
      updateCompletionSummary();
    }
  });

  loadManifest();
})();
