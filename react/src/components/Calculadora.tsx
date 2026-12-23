import "./Calculadora.css"
import { useState } from "react"

type TypeOperador = '+' | '-' | '*' | '/'

export function Calculadora() {
  const [display, setDisplay] = useState("0");
  const [operador, setOperador] = useState<TypeOperador | null>(null)
  const [valorPrevio, setValorPrevio] = useState<number | null>(null)
  const [aguardandoOperador, setAguardandoOperador] = useState(false)

  function formatarNum(value: number){
    if(!Number.isFinite(value))return "Error";

    const rounded = Number.parseFloat(value.toPrecision(12))
    return String(rounded)
  }

  function handleNumero(value: string){
    if(display === "Error"){
        setDisplay(value === "," ? '0' : value)
        setAguardandoOperador(false)
        return
    }

    if(aguardandoOperador){
        setDisplay(value === "," ? "0" : value)
        setAguardandoOperador(false)
        return
    }

    if(value === ',' && display.includes(".")) return;

    if(display === "0" && value !== ","){
        setDisplay(value)
        return
    }

    setDisplay(display + (value === "," ? '.' : value))
  }

  function calculo(a: number, b: number, op: TypeOperador){
    switch(op){
        case '+':
            return a + b;
        case '-':
            return a - b;
        case '*':
            return a * b;
        case "/":
            return b === 0 ? NaN : a / b;
    }
  }

  
  function handleOperator(nextOperator: TypeOperador) {
      if (display === 'Error') return;

      const currentValue = Number(display);

      if (valorPrevio !== null && operador && !aguardandoOperador) {
          const result = calculo(valorPrevio, currentValue, operador);

          setDisplay(formatarNum(result));
          setValorPrevio(Number.isFinite(result) ? result : null);
      } else {
          setValorPrevio(currentValue);
      }

      setOperador(nextOperator);
      setAguardandoOperador(true);
  }

  function handleIgual(){
    if(
      valorPrevio === null ||
      operador === null ||
      aguardandoOperador ||
      display === "Error"
    ) return;

    const result = calculo(
      valorPrevio,
      Number(display),
      operador
    )

    setDisplay(formatarNum(result))
    setValorPrevio(null)
    setOperador(null)
    setAguardandoOperador(true)
  }

  function handleClear(){
    setDisplay('0')
    setValorPrevio(null)
    setOperador(null)
    setAguardandoOperador(false)
  }

  function handlePercent(){
    if(display === 'Error') return;

    setDisplay(formatarNum(Number(display) / 100))
    setAguardandoOperador(true)
  }

  function handleSign(){
    if (display === 'Erro' || Number(display) === 0) return;

    setDisplay(formatarNum(Number(display) * -1));
  }

  function handleBackspace(){
    if(display === 'Error' || aguardandoOperador){
      setDisplay('0')
      setAguardandoOperador(false)
      return;
    }

     setDisplay(display.length > 1 ? display.slice(0, -1) : '0');
  }

  return (
    <main>
      <section className="container">

        <div className="display">
            <output className="valor">
                {display}
            </output>
        </div>

        <div className="btn-container">
          <button className="btn btn-clear" onClick={handleClear}>
            C
          </button>

          <button className="btn btn-operador" onClick={handlePercent}>
            %
          </button>

          <button className="btn btn-operador" onClick={handleSign}>
            ±
          </button>

          <button className="btn btn-operador" onClick={() => handleOperator('/')}>
            ÷
          </button>

          <button className="btn" onClick={() => handleNumero('7')}>7</button>
          <button className="btn" onClick={() => handleNumero('8')}>8</button>
          <button className="btn" onClick={() => handleNumero('9')}>9</button>

          <button className="btn btn-operador" onClick={() => handleOperator('*')}>
            x
          </button>

          <button className="btn" onClick={() => handleNumero('4')}>4</button>
          <button className="btn" onClick={() => handleNumero('5')}>5</button>
          <button className="btn" onClick={() => handleNumero('6')}>6</button>

          <button className="btn btn-operador" onClick={() => handleOperator('-')}>
            -
          </button>

          <button className="btn" onClick={() => handleNumero('1')}>1</button>
          <button className="btn" onClick={() => handleNumero('2')}>2</button>
          <button className="btn" onClick={() => handleNumero('3')}>3</button>

          <button className="btn btn-operador" onClick={() => handleOperator('+')}>
            +
          </button>

          <button className="btn" onClick={handleBackspace}>
            ⌫
          </button>

          <button className="btn" onClick={() => handleNumero('0')}>
            0
          </button>

          <button className="btn" onClick={() => handleNumero(",")}>
            ,
          </button>

          <button className="btn btn-igualdade" onClick={handleIgual}>
            =
          </button>

        </div>

      </section>
    </main>
  )
}
