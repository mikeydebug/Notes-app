// ==========================================
// IMPORTS
// ==========================================
// Import useState hook from React for managing component state
import { useState } from 'react'

// ==========================================
// MAIN APP COMPONENT
// ==========================================
/**
 * Notes App - A simple and elegant note-taking application
 * 
 * This app allows users to:
 * - Create notes with a title and content
 * - View all saved notes in a grid layout
 * - Delete individual notes
 * 
 * Built with React 19, Vite, and Tailwind CSS
 */
function App() {
  
  // ==========================================
  // STATE MANAGEMENT
  // ==========================================
  
  // State for storing the current title being typed in the input field
  // This is a temporary storage that gets cleared after submission
  const [title, setTitle] = useState('')
  
  // State for storing the current note content being typed in the textarea
  // This is a temporary storage that gets cleared after submission
  const [note, setNote] = useState('')
  
  // State for storing all saved notes (array of objects)
  // Each object has a structure: { title: "...", note: "..." }
  // This is the main data storage for our app
  const [tasks, setTasks] = useState([])

  // ==========================================
  // EVENT HANDLERS
  // ==========================================
  
  /**
   * formHandler - Handles the form submission when user adds a new note
   * @param {Event} e - The form submission event
   * 
   * How it works:
   * 1. Prevents page reload (default form behavior)
   * 2. Creates a copy of existing notes array
   * 3. Adds new note object to the beginning of array
   * 4. Updates the state with new array
   * 5. Clears the input fields for next entry
   */
  const formHandler = (e) => {
    // Prevent the default form submission behavior (which reloads the page)
    e.preventDefault();

    // Create a copy of the current tasks array to avoid direct state mutation
    // Spread operator (...) creates a new array with all existing elements
    const copyTask = [...tasks];
    
    // Add the new note to the BEGINNING of the array (most recent first)
    // unshift() adds to the start, push() would add to the end
    copyTask.unshift({ title, note });
    
    // Update the tasks state with the new array
    // This triggers a re-render and displays the new note
    setTasks(copyTask);

    // Log for debugging purposes (can see in browser console)
    console.log("✅ Note added successfully:", { title, note });
    
    // Clear the input fields by resetting state to empty strings
    // This prepares the form for the next note entry
    setTitle('');
    setNote('');
  }

  /**
   * deleteHandler - Handles deletion of a note by its index
   * @param {number} index - The position of the note in the array
   * 
   * How it works:
   * 1. Creates a copy of the notes array
   * 2. Removes the note at the specified index
   * 3. Updates state with the modified array
   */
  const deleteHandler = (index) => {
    // Create a copy of the current tasks array
    const copyTask = [...tasks];
    
    // Remove 1 element at the specified index position
    // splice(index, 1) means: starting at 'index', remove 1 item
    copyTask.splice(index, 1);
    
    // Update the state with the modified array
    // This removes the note from the display
    setTasks(copyTask);
    
    // Log for debugging
    console.log(`🗑️ Note at position ${index + 1} deleted`);
  }

  // ==========================================
  // JSX RENDER - THE UI
  // ==========================================
  return (
    // Main container with beautiful gradient background
    <div className='min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex flex-col items-center py-10 px-4'>

      {/* ==========================================
          HEADER SECTION - Title and Logo
          ========================================== */}
      <div className='text-center mb-8'>
        {/* Main app title with emoji */}
        <h1 className='text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-2xl'>
          📝 Notes App
        </h1>
        
        {/* Logo container with hover effect */}
        <div className='flex justify-center mb-4'>
          <div className='h-32 w-32 overflow-hidden rounded-2xl shadow-2xl border-4 border-white/30 hover:scale-110 hover:rotate-3 transition-all duration-300'>
            <img 
              src="https://img.freepik.com/premium-vector/notes-icon-logo-vector-design-template_827767-4987.jpg" 
              alt="Notes App Logo" 
              className='w-full h-full object-cover'
            />
          </div>
        </div>
        
        {/* Subtitle/tagline */}
        <p className='text-white/80 text-lg mb-4'>
          Organize your thoughts, one note at a time ✨
        </p>
      </div>

      {/* ==========================================
          FORM SECTION - Add New Note
          ========================================== */}
      <div className='w-full max-w-2xl mb-12'>
        <form 
          className='bg-white/95 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-gray-200' 
          onSubmit={formHandler}
        >
          {/* Form heading */}
          <h2 className='text-2xl font-bold text-gray-800 mb-6 text-center'>
            ✍️ Create New Note
          </h2>

          {/* Title input field */}
          <div className='mb-6'>
            <label className='block text-gray-700 font-semibold mb-2 text-left'>
              📌 Title
            </label>
            <input 
              type="text" 
              placeholder='Enter note title...' 
              className='w-full border-2 border-gray-300 rounded-lg p-3 text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none transition-all duration-200'
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required // HTML5 validation - field cannot be empty
            />
          </div>

          {/* Note content textarea */}
          <div className='mb-6'>
            <label className='block text-gray-700 font-semibold mb-2 text-left'>
              📄 Note Content
            </label>
            <textarea 
              placeholder='Write your note here...' 
              className='w-full border-2 border-gray-300 rounded-lg h-32 p-3 text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 focus:outline-none resize-none transition-all duration-200'
              value={note}
              onChange={(e) => setNote(e.target.value)}
              required // HTML5 validation - field cannot be empty
            />
          </div>

          {/* Submit button with hover and active effects */}
          <button 
            type="submit" 
            className='w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white px-6 py-3 rounded-lg font-semibold shadow-lg hover:shadow-xl transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200'
          >
            ➕ Add Note
          </button>
        </form>
      </div>

      {/* ==========================================
          NOTES DISPLAY SECTION - Grid of Cards
          ========================================== */}
      <div className='w-full max-w-7xl'>
        {/* Section header with note count */}
        <div className='mb-8 text-center'>
          <h2 className='text-4xl font-bold text-white drop-shadow-lg mb-2'>
            📚 Your Notes
          </h2>
          <p className='text-white/70 text-lg'>
            {/* Conditional rendering based on number of notes */}
            {tasks.length === 0 
              ? 'No notes yet. Create your first note above!' 
              : `${tasks.length} ${tasks.length === 1 ? 'note' : 'notes'} saved`
            }
          </p>
        </div>

        {/* Conditional rendering: Show notes grid OR empty state */}
        {tasks.length > 0 ? (
          // NOTES GRID - Shows when there are notes
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-4'>
            {/* 
              Map through tasks array to create a card for each note
              .map() creates a new array by transforming each element
              'task' is each note object { title: "...", note: "..." }
              'index' is the position in the array (0, 1, 2, ...)
            */}
            {tasks.map((task, index) => (
              // Individual note card
              // 'key={index}' helps React identify which items changed
              <div 
                key={index} 
                className='bg-gradient-to-br from-gray-800 to-gray-900 p-6 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-gray-700'
              >
                {/* Card header with note number */}
                <div className='flex items-start justify-between mb-3'>
                  {/* 
                    IMPORTANT: Use task.title NOT title
                    task.title = the saved title from this specific note
                    title = current input field value (wrong!)
                  */}
                  <h3 className='text-2xl font-bold text-white break-words flex-1'>
                    {task.title}
                  </h3>
                  {/* Note number badge */}
                  <span className='text-blue-400 text-sm ml-2 whitespace-nowrap'>
                    #{index + 1}
                  </span>
                </div>

                {/* 
                  Note content
                  IMPORTANT: Use task.note NOT note
                  task.note = the saved content from this specific note
                  note = current textarea value (wrong!)
                */}
                <p className='text-gray-300 mb-4 leading-relaxed break-words min-h-[60px]'>
                  {task.note}
                </p>

                {/* Divider line */}
                <div className='border-t border-gray-700 mb-4'></div>

                {/* Delete button */}
                <button 
                  className='w-full bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white px-4 py-2 rounded-lg font-semibold shadow-md hover:shadow-lg transform hover:scale-[1.02] active:scale-[0.98] transition-all duration-200'
                  onClick={() => deleteHandler(index)}
                >
                  🗑️ Delete Note
                </button>
              </div>
            ))}
          </div>
        ) : (
          // EMPTY STATE - Shows when there are no notes
          <div className='flex flex-col items-center justify-center py-12'>
            <div className='text-8xl mb-4'>📝</div>
            <p className='text-white/60 text-xl'>
              Start by adding your first note!
            </p>
          </div>
        )}
      </div>

      {/* ==========================================
          FOOTER SECTION - Attribution
          ========================================== */}
      <footer className='mt-20 mb-10 text-white/80 text-center'>
        <p className='text-lg mb-2'>
          Made with <span className='text-red-500 animate-pulse'>❤️</span> by{' '}
          <span className='font-bold text-white'>Mayank Soni</span>
        </p>
        <p className='text-sm text-white/60'>
          Built with React + Vite + Tailwind CSS
        </p>
      </footer>

    </div>
  )
}

// Export the App component so it can be used in main.jsx
export default App
