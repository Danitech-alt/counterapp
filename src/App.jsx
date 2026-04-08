import {Container, Card, Titre, Button, ButtonCard, Number} from "./assets/style";
import { useState } from "react";
import { useEffect } from "react";



function App (){
const [count, SetCount] = useState(0);
const [isRunning, SetIsRunning] = useState(false);

useEffect(() =>{
  let interval;

  if(isRunning){
    interval = setInterval(() =>{
      SetCount(prev => prev +1);
    },1000); //Ajoute 1 toutes les 1000ms
  }
  return () => clearInterval(interval);
}, [isRunning]);

  return (
    <Container>
      <Card>
        <Titre>My Counter App</Titre>

       <Number> Mon nombre  : {count} </Number>
          
        <ButtonCard>
          <Button $hover = "#8cfc90" onClick={()=> SetIsRunning(true)}>Start</Button>
          <Button $hover = "#f50b0b" $color ="#f80808" $hovercolor="#000000" onClick={() => SetIsRunning(false)} >Stop</Button>
          <Button $hover = "#fcb353" $color ="#a76708" $hovercolor="#000000" onClick={()=> {SetIsRunning(false); SetCount(0);}}>Reset</Button>
        </ButtonCard>

     </Card>
    </Container>

)
    };

export default App;