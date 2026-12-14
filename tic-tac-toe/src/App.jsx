import Player from "./components/player";

function App() {
  return (
    <main>
      <div id="game-container">
        <ol id="players">
          <Player />
          <Player />
        </ol>
        GAME BOARD
      </div>
    </main>
  );
}

export default App;
