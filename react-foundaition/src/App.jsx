import { CORE_CONCEPTS, EXAMPLES } from "./data";
import CoreConcept from "./components/CoreConcept";
import Header from "./components/Header";
import TabButton from "./components/TabButton";
import { useState } from "react";

import { useState } from "react";

function App() {
<<<<<<< HEAD
  // let selectedTopic = "Please Choose A Topic";

  const [selectedTopic, setSelectedTopic] = useState("Please Choose A Topic");
=======
  const [selectedTopic, setSelectedTopic] = useState();
>>>>>>> 52e16a74e2439be289f7891c57e36c2aa42d0e24

  function handleClick(value) {
    setSelectedTopic(value);
    console.log(selectedTopic);
  }

  return (
    <div>
      <Header />
      <main>
        <section id="core-concepts">
          <h2>Core Concepts</h2>
          <ul>
            {CORE_CONCEPTS.map((CORE_CONCEPTS) => (
              <CoreConcept key={CoreConcept.title} {...CORE_CONCEPTS} />
            ))}
          </ul>
        </section>
        <section id="examples">
          <h2>Examples</h2>
          <menu>
            <TabButton
              isSelected={selectedTopic === "components"}
              onSelect={() => handleClick("components")}
            >
              Components
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "jsx"}
              onSelect={() => handleClick("jsx")}
            >
              JSX
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "props"}
              onSelect={() => handleClick("props")}
            >
              Props
            </TabButton>
            <TabButton
              isSelected={selectedTopic === "state"}
              onSelect={() => handleClick("state")}
            >
              State
            </TabButton>
          </menu>
        </section>
<<<<<<< HEAD
        <div id="tab-content">
          <h3>{EXAMPLES[selectedTopic].title}</h3>
          <p>{EXAMPLES[selectedTopic].descripition}</p>
          <pre>
            <code>CODE</code>
          </pre>
        </div>
=======
        {!selectedTopic && <p>Please Choose A Topic</p>}
        {selectedTopic && (
          <div id="tab-content">
            <h3>{EXAMPLES[selectedTopic].title}</h3>
            <p>{EXAMPLES[selectedTopic].description}</p>
            <pre>
              <code>{EXAMPLES[selectedTopic].code}</code>
            </pre>
          </div>
        )}
>>>>>>> 52e16a74e2439be289f7891c57e36c2aa42d0e24
      </main>
    </div>
  );
}

export default App;
