export const MoodBoardItem = ({ color, image, description }) => {
  const styling = {
    backgroundColor: color
  };

  return (
    <div style={styling} className="mood-board-item">
      <img src={image} className="mood-board-image" alt={description || "Mood board item"} />
      <h3 className="mood-board-text">{description}</h3>
    </div>
  );
};

export const MoodBoard = () => {
  return (
    <div className="mood-board">
      <h1 className="mood-board-heading">Destination Mood Board</h1>
      
      <div className="mood-board-grid">
        <MoodBoardItem 
          color="red" 
          image="https://cdn.freecodecamp.org/curriculum/labs/pathway.jpg" 
          description="Between two mountines" 
        />
        
        <MoodBoardItem 
          color="blue" 
          image="https://cdn.freecodecamp.org/curriculum/labs/shore.jpg" 
          description="Infront of the sea" 
        />
        
        <MoodBoardItem 
          color="green" 
          image="https://cdn.freecodecamp.org/curriculum/labs/grass.jpg" 
          description="Green and sea" 
        />
      </div>
    </div>
  );
};

export function App() {
  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <MoodBoard />
    </div>
  );
}

// --- Optional: Basic Styling so it looks nice ---
// You can move this to your index.css file if you prefer.
const styleTag = document.createElement("style");
styleTag.innerHTML = `
  .mood-board {
    max-width: 900px;
    margin: 0 auto;
  }
  .mood-board-heading {
    text-align: center;
    font-size: 2rem;
    margin-bottom: 30px;
    color: #333;
  }
  .mood-board-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 20px;
  }
  .mood-board-item {
    border-radius: 12px;
    padding: 15px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    overflow: hidden;
  }
  .mood-board-image {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 8px;
    display: block;
  }
  .mood-board-text {
    text-align: center;
    color: #fff;
    margin-top: 15px;
    font-size: 1.1rem;
    text-shadow: 1px 1px 2px rgba(0,0,0,0.3);
  }
`;
document.head.appendChild(styleTag);