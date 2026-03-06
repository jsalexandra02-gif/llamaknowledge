export default function App() {

  const llamaFacts = [
  "Llamas were domesticated in the Andes thousands of years ago.",
  "They have soft padded feet instead of hard hooves.",
  "Llamas communicate with quiet humming sounds.",
  "Farmers sometimes use llamas to guard sheep.",
  "They can recognize familiar humans and animals.",
  "Llamas like to rest together in the sun.",
  "Last fact A: Llamas sometimes spit when they’re annoyed.",
  "Last fact B: Most llamas are actually calm and curious."
]

  const showSpitFact = false

  return (
    <div className="page">
      <div className="card">
        <h1>🦙 Random Llama Knowledge</h1>
        <p className="subtitle">Some random llama facts I thought were kind of interesting.</p>

        <ul className="facts">
          {llamaFacts.slice(0,6).map((fact, index) => (
            <li key={index}>{fact}</li>
          ))}

          <li>
            {showSpitFact ? llamaFacts[6] : llamaFacts[7]}
          </li>
        </ul>


      </div>
    </div>
  )
}