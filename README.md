<h1 align="center">Memory Management Visualiser</h1>

<p align="center">
  <strong>A Simple Operating Systems Mini-Project Simulator</strong><br>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
</p>

## 📌 Overview

The **Memory Management Visualiser** is a beginner-friendly web application built for 2nd-year Computer Science students as an Operating Systems mini-project. It simulates and provides a dynamic visual representation of how an OS allocates memory blocks to incoming processes using distinct contiguous partition allocation algorithms.

## 🛠️ Tech Stack

This project was intentionally kept lightweight, omitting any complex backend servers or frontend frameworks so that it holds the true 'college assignment' essence and remains mathematically transparent.

- **HTML5:** Semantic architecture for layout configuration.
- **CSS3:** Custom pure-CSS styling (modern, flat, responsive design) without utilizing rigid frameworks like Tailwind or Bootstrap.
- **Vanilla JavaScript:** Contains all the raw logic tracking states, arrays, and algorithms, while managing the Virtual Document Object Model (DOM) updates independently.

## ✨ Core Features

- **Algorithm Simulation:** Test the difference between standard fixed-partition allocation schemas.
- **Visual Feedback:** Watch memory blocks fill up dynamically based on proportions.
- **Fragmentation Recognition:** Intelligently highlights residual empty space (Internal Fragmentation) inside an allocated block with bright error markings.
- **Execution Log Tracker:** Trace the code’s decision process step-by-step through a detailed output terminal mimicking standard OS console printouts.

## 🚀 Usage

You do not need Node.js, Python, or a complicated local server to run this.

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/memory-management-visualiser.git
   ```
2. Navigate to the project folder.
3. Simply **double-click** the `index.html` file to open it in your browser of choice.

## 🧠 Understanding the Algorithms

This simulation utilizes three core fixed-partition techniques commonly taught in OS module curriculums mapping exactly 1 process parameter to 1 memory block available partition per iteration:

### 1. First Fit
Scans the memory blocks sequentially and fits the process into the *first* block that is robust enough to house it. 
> *Pros: Extremely fast block search time.*  
> *Cons: Promotes rapid fragmentation generation.*

### 2. Best Fit
Examines *all* memory blocks and assigns the process to the smallest block that has adequate magnitude to contain it. 
> *Pros: Excellent at preserving large holes for large processes.*  
> *Cons: Much slower. Generates extremely tiny residual fragments that are largely useless to other processes.*

### 3. Worst Fit
Actively searches for the *largest available block* and maps the process directly into it. 
> *Pros: Guarantees that any leftover fragment generated remains large enough to potentially allocate a subsequent process.*  
> *Cons: Exhausts largest blocks very quickly denying memory to large processes later in the queue.*

## 📂 Project Structure

```text
├── index.html     // The main dashboard and web-app shell container
├── style.css      // Cascading rules handling grids, animations, and color aesthetics 
├── script.js      // Contains array manipulation logic, event listeners, and algorithm math
└── README.md      // Project documentation
```

## 📝 Expected Viva Explanation Structure
If you are submitting this for a class, be prepared to explain:
1. **Why isn't there external fragmentation?** -> Because this specific project maps *Fixed/Static Partitioning* where each block allocates to exactly *one* process, meaning leftover space inside is deemed *Internal Fragmentation*.
2. **Where does Best Fit keep its data?** -> Array logic iterations `for (let i = 0; i < blocks.length; i++)` run a discrepancy check subtracting process size from block size and logging a minimum diff index variable.
