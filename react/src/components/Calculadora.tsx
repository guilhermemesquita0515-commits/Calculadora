import "./Calculadora.css"

export function Calculadora() {
  return (
    <main className="backpage">
      <section className="container">
        <output></output>

        <div className="btn-container">
          <button>C</button>
          <button>%</button>
          <button>/</button>
          <button>X</button>
        </div>
      </section>
    </main>
  )
}

