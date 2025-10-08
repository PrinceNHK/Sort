# **App Name**: SortView

## Core Features:

- Algorithm Selection: Allow users to choose from a variety of sorting algorithms (e.g., Bubble Sort, Merge Sort, Quick Sort, Insertion Sort, Selection Sort) via a dropdown menu.
- Data Visualization: Visually represent the sorting process using bars of different heights corresponding to the numerical values, with animated swaps and comparisons.
- Step-by-Step Controls: Implement controls (Play/Pause, Next Step, Previous Step, Reset) to allow users to step through the algorithm's execution, forwards and backwards.
- Speed Adjustment: Implement a slider or input field to control the speed of the animation, allowing users to speed up or slow down the visualization.
- Array Generation: Implement buttons/inputs for users to generate their own array, populate a random array, specify custom array sizes, and allow data to be uploaded from a file.
- Code Highlighting: Display the code of the selected algorithm with line-by-line highlighting to show the current operation being executed, synchronised with the visualization. If any data is entered manually from file, that is stored to the Cloud SQL database.
- Algorithm Explanation: Provide a brief description and complexity analysis (Big O notation) of each sorting algorithm to help users understand their performance characteristics, displayed in an accordion UI element that users can interact with to read more information about their chosen algorithm.

## Style Guidelines:

- Primary color: Deep sky blue (#42A5F5) for a clean and technical feel.
- Background color: Light gray (#F5F5F5) to provide a neutral backdrop that highlights the visualization.
- Accent color: Orange (#FF9800) to draw attention to interactive elements and key steps in the algorithm.
- Font pairing: 'Space Grotesk' (sans-serif) for headers and 'Inter' (sans-serif) for body text.
- Use flat, geometric icons for controls (play, pause, step, reset) that are intuitive and visually consistent.
- Divide the screen into logical sections for algorithm selection, visualization, controls, code display, and explanations, ensuring a clear visual hierarchy.
- Use smooth, subtle transitions and animations to highlight data swaps and comparisons during the sorting process. Each movement of the visual elements should appear seamless and aid understanding.