// State management
let initialBlocks = [];
let processes = [];

// DOM Elements
const blockSizesInput = document.getElementById('blockSizes');
const processSizesInput = document.getElementById('processSizes');
const algorithmSelect = document.getElementById('algorithm');
const allocateBtn = document.getElementById('allocateBtn');
const resetBtn = document.getElementById('resetBtn');
const memoryBlocksContainer = document.getElementById('memoryBlocksContainer');
const logContainer = document.getElementById('logContainer');

/**
 * Utility function to parse input strings into an array of integers.
 * E.g., "100, 200, 300" -> [100, 200, 300]
 */
function parseInput(inputStr) {
    return inputStr.split(',')
        .map(item => parseInt(item.trim(), 10))
        .filter(item => !isNaN(item) && item > 0);
}

/**
 * Initialize the visualization based on current inputs without allocating.
 */
function initVisualization() {
    clearLogs();
    
    const blockSizes = parseInput(blockSizesInput.value);
    processes = parseInput(processSizesInput.value);

    // Create block objects with metadata
    initialBlocks = blockSizes.map((size, index) => ({
        id: index + 1,
        totalSize: size,
        allocatedProcessId: null, // Null means free
        allocatedSize: 0
    }));

    renderBlocks(initialBlocks);
    
    if (initialBlocks.length === 0) {
        logOutput("Please enter valid positive numbers for memory blocks.", 'error');
    }
}

/**
 * Render the blocks to the UI.
 * @param {Array} blocksArray - The array of block objects to render.
 */
function renderBlocks(blocksArray) {
    if (blocksArray.length === 0) {
        memoryBlocksContainer.innerHTML = '<p class="placeholder-text">No blocks to display.</p>';
        return;
    }

    memoryBlocksContainer.innerHTML = ''; // Clear container

    // Find the max block size to proportionally calculate widths
    const maxBlockSize = Math.max(...blocksArray.map(b => b.totalSize));

    blocksArray.forEach(block => {
        // Calculate proportional width of the block container itself relative to largest block
        // (Ensures minimum 50% width so tiny blocks are still visible)
        const blockRelativeWidth = 50 + (block.totalSize / maxBlockSize) * 50;

        const blockDiv = document.createElement('div');
        blockDiv.className = 'memory-block';
        blockDiv.style.width = `${blockRelativeWidth}%`;
        
        // Block label (e.g., "Block 1 (500KB)")
        const labelDiv = document.createElement('div');
        labelDiv.className = 'block-label';
        labelDiv.textContent = `Block ${block.id} [${block.totalSize}]`;
        blockDiv.appendChild(labelDiv);

        if (block.allocatedProcessId !== null) {
            // It has been allocated to a process
            const usedPercentage = (block.allocatedSize / block.totalSize) * 100;
            const fragmentation = block.totalSize - block.allocatedSize;

            if (fragmentation > 0) {
                blockDiv.classList.add('has-fragmentation');
                
                // Show fragmentation text
                const fragLabel = document.createElement('div');
                fragLabel.className = 'fragmentation-label';
                fragLabel.textContent = `${fragmentation} empty`;
                blockDiv.appendChild(fragLabel);
            }

            // The filled chunk visualizer
            const chunkDiv = document.createElement('div');
            chunkDiv.className = 'allocated-chunk';
            chunkDiv.style.width = `${usedPercentage}%`;
            chunkDiv.textContent = `P${block.allocatedProcessId}`;
            
            blockDiv.appendChild(chunkDiv);
        }

        memoryBlocksContainer.appendChild(blockDiv);
    });
}

/**
 * Helper to log text results
 */
function logOutput(message, type = 'normal') {
    const entry = document.createElement('div');
    entry.className = `log-entry ${type}`;
    entry.textContent = message;
    logContainer.appendChild(entry);
    logContainer.scrollTop = logContainer.scrollHeight;
}

function clearLogs() {
    logContainer.innerHTML = '';
}

/**
 * --- ALLOCATION ALGORITHMS ---
 * Each algorithm takes a deep copy of blocks and the processes array,
 * performs allocation, and returns the modified blocks array.
 */

function firstFit(blocks, processes) {
    logOutput("Starting First Fit Allocation...", "normal");
    
    processes.forEach((procSize, pIndex) => {
        const procId = pIndex + 1;
        let allocated = false;

        // Scan blocks from left to right (0 to n)
        for (let i = 0; i < blocks.length; i++) {
            // If block is free and large enough
            if (blocks[i].allocatedProcessId === null && blocks[i].totalSize >= procSize) {
                blocks[i].allocatedProcessId = procId;
                blocks[i].allocatedSize = procSize;
                allocated = true;
                logOutput(`✔️ Process ${procId} (${procSize}) -> Block ${blocks[i].id}`, "success");
                break; // Stop searching once placed
            }
        }

        if (!allocated) {
            logOutput(`❌ Process ${procId} (${procSize}) could not be allocated.`, "error");
        }
    });

    return blocks;
}

function bestFit(blocks, processes) {
    logOutput("Starting Best Fit Allocation...", "normal");
    
    processes.forEach((procSize, pIndex) => {
        const procId = pIndex + 1;
        let bestIdx = -1;
        let minDiff = Infinity;

        // Scan all blocks to find the tightest fit
        for (let i = 0; i < blocks.length; i++) {
            if (blocks[i].allocatedProcessId === null && blocks[i].totalSize >= procSize) {
                const diff = blocks[i].totalSize - procSize;
                if (diff < minDiff) {
                    minDiff = diff;
                    bestIdx = i;
                }
            }
        }

        if (bestIdx !== -1) {
            blocks[bestIdx].allocatedProcessId = procId;
            blocks[bestIdx].allocatedSize = procSize;
            logOutput(`✔️ Process ${procId} (${procSize}) -> Block ${blocks[bestIdx].id}`, "success");
        } else {
            logOutput(`❌ Process ${procId} (${procSize}) could not be allocated.`, "error");
        }
    });

    return blocks;
}

function worstFit(blocks, processes) {
    logOutput("Starting Worst Fit Allocation...", "normal");
    
    processes.forEach((procSize, pIndex) => {
        const procId = pIndex + 1;
        let worstIdx = -1;
        let maxDiff = -1;

        // Scan all blocks to find the largest available chunk
        for (let i = 0; i < blocks.length; i++) {
            if (blocks[i].allocatedProcessId === null && blocks[i].totalSize >= procSize) {
                const diff = blocks[i].totalSize - procSize;
                if (diff > maxDiff) {
                    maxDiff = diff;
                    worstIdx = i;
                }
            }
        }

        if (worstIdx !== -1) {
            blocks[worstIdx].allocatedProcessId = procId;
            blocks[worstIdx].allocatedSize = procSize;
            logOutput(`✔️ Process ${procId} (${procSize}) -> Block ${blocks[worstIdx].id}`, "success");
        } else {
            logOutput(`❌ Process ${procId} (${procSize}) could not be allocated.`, "error");
        }
    });

    return blocks;
}

/**
 * Handle Allocation execution
 */
allocateBtn.addEventListener('click', () => {
    // 1. Reset state from inputs
    initVisualization();
    
    if (initialBlocks.length === 0 || processes.length === 0) return;

    // 2. Deep copy blocks so we don't mutate the initial state permanently
    // (Allows user to repeatedly click different algorithms without reloading page)
    let blocksState = JSON.parse(JSON.stringify(initialBlocks));
    const algo = algorithmSelect.value;
    
    logOutput("-------------------------");

    // 3. Execute chosen algorithm
    if (algo === 'firstFit') {
        blocksState = firstFit(blocksState, processes);
    } else if (algo === 'bestFit') {
        blocksState = bestFit(blocksState, processes);
    } else if (algo === 'worstFit') {
        blocksState = worstFit(blocksState, processes);
    }

    logOutput("Allocation Complete.", "normal");

    // 4. Update UI with the final allocated state
    renderBlocks(blocksState);
});

/**
 * Handle Reset
 */
resetBtn.addEventListener('click', () => {
    // Reset to sensible defaults for testing
    blockSizesInput.value = "100, 500, 200, 300, 600";
    processSizesInput.value = "212, 417, 112, 426";
    initVisualization();
});

// Initial Setup on load
window.onload = initVisualization;
