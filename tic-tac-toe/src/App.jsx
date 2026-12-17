import Player from "./components/Player";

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
      LOGS
    </main>
  );
}

export default App;
