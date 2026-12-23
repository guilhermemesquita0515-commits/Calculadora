
import "./Calculadora.css"
import { useState } from "react"

type Operator = '+' | '-' | '*' | '/'

export function Calculadora() {
  const [display, setDisplay] = useState("0");
  const [operator, setOperator] = useState<Operator | null>(null)
  const [previousValue, setPreviousValue] = useState<number | null>(null)
  const [waitingForOperator, setWaitingForOperator] = useState(false)

  function formatNumber(value: number){
    if(!Number.isFinite(value))return "Error";

    const rounded = Number.parseFloat(value.toPrecision(12))
    return String(rounded)
  }

  function handleNumber(value: string){
    if(display === "Error"){
        setDisplay(value === "," ? '0' : value)
        setWaitingForOperator(false)
        return
    }

    if(waitingForOperator){
        setDisplay(value === "," ? "0" : value)
        setWaitingForOperator(false)
        return
    }

    if(value === ',' && display.includes(".")) return;

    if(display === "0" && value !== ","){
        setDisplay(value)
        return
    }

    setDisplay(display + (value === "," ? '.' : value))
  }

  function calculate(a: number, b: number, op: Operator){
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

  function handleOperator(nextOperator: Operator) {
      if (display === 'Error') return;

      const currentValue = Number(display);

      if (previousValue !== null && operator && !waitingForOperator) {
          const result = calculate(previousValue, currentValue, operator);

          setDisplay(formatNumber(result));
          setPreviousValue(Number.isFinite(result) ? result : null);
      } else {
          setPreviousValue(currentValue);
      }

      setOperator(nextOperator);
      setWaitingForOperator(true);
  }

  function handleEquals(){
    if(
      previousValue === null ||
      operator === null ||
      waitingForOperator ||
      display === "Error"
    ) return;

    const result = calculate(
      previousValue,
      Number(display),
      operator
    )

    setDisplay(formatNumber(result))
    setPreviousValue(null)
    setOperator(null)
    setWaitingForOperator(true)
  }

  function handleClear(){
    setDisplay('0')
    setPreviousValue(null)
    setOperator(null)
    setWaitingForOperator(false)
  }

  function handlePercent(){
    if(display === 'Error') return;

    setDisplay(formatNumber(Number(display) / 100))
    setWaitingForOperator(true)
  }

  function handleSign(){
    if (display === 'Erro' || Number(display) === 0) return;

    setDisplay(formatNumber(Number(display) * -1));
  }

  function handleBackspace(){
    if(display === 'Error' || waitingForOperator){
      setDisplay('0')
      setWaitingForOperator(false)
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

          <button className="btn" onClick={() => handleNumber('7')}>7</button>
          <button className="btn" onClick={() => handleNumber('8')}>8</button>
          <button className="btn" onClick={() => handleNumber('9')}>9</button>

          <button className="btn btn-operador" onClick={() => handleOperator('*')}>
            x
          </button>

          <button className="btn" onClick={() => handleNumber('4')}>4</button>
          <button className="btn" onClick={() => handleNumber('5')}>5</button>
          <button className="btn" onClick={() => handleNumber('6')}>6</button>

          <button className="btn btn-operador" onClick={() => handleOperator('-')}>
            -
          </button>

          <button className="btn" onClick={() => handleNumber('1')}>1</button>
          <button className="btn" onClick={() => handleNumber('2')}>2</button>
          <button className="btn" onClick={() => handleNumber('3')}>3</button>

          <button className="btn btn-operador" onClick={() => handleOperator('+')}>
            +
          </button>

          <button className="btn" onClick={handleBackspace}>
            ⌫
          </button>

          <button className="btn" onClick={() => handleNumber('0')}>
            0
          </button>

          <button className="btn" onClick={() => handleNumber(",")}>
            ,
          </button>

          <button className="btn btn-igualdade" onClick={handleEquals}>
            =
          </button>

        </div>

      </section>
    </main>
  )
}
