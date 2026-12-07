import { useState } from "react";
function App(){
  //state (Estado)
  const [message, setMessage] = useState ("Ola, mundo!")
  

return(
<div>
  <h1>{message}</h1>
  <button onClick={()=> {
    setMessage("Ola fui Cliado");
  }}>
    Mudar mensagem
  </button>
</div>
)
}


export default App;