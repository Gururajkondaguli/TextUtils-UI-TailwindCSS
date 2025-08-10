 
import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
import {
  BrowserRouter as Router,
  Switch,
  Route
 
} from "react-router-dom";

function App() {

   const [mode,setMode] = useState('dark');    //wheather dark mode is enable or not
   const [alert,setAlert] =useState(null);
   const [guru,setGuru]=useState(null);

   const showAlert = (message,type) =>
   {
    setAlert({
        msg:message,
        type:type
    })

    setTimeout( ()=>
    {
        setAlert(null);
    },3000)
        
   }


   const toggleMode = () =>
   {
        if(mode === 'light')
        {
          setMode('dark');
          document.body.style.backgroundColor = ' #042743';
          showAlert("Dark mode hs been Enabled", "success");
          // document.title='dark-mode'
          // setInterval(()=>
          // {
          //     document.title='Install Textutils'
          // },2000)
          // setInterval(()=>
          //   {
          //       document.title='Textutils is Amazing'
          //   },1500)
        }
        else
        {
            setMode('light');
            document.body.style.backgroundColor = 'white';
            showAlert("Light mode hs been Enabled", "success");
            // document.title='light-mode'
        }
   }

  return (
    <>
      

{/* <Navbar title="TextUtils" aboutText="About Us" /> */}
{/* <Navbar/> */}
<Router>
<Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />
<Alert alert={alert}/>

<div className="container my-3">
<Switch>
        <Route exact path="/About">
            <About mode={mode}/>
          </Route>
          
          
          <Route exact path="/">
          <TextForm  showAlert={showAlert} heading="Try TextUtils-word counter,character counter,remove extra spaces" mode={mode}/> 
          </Route>
</Switch>

</div>

</Router>

{/* <div className="container my-3">
<About/>
</div> */}

    </>
  );
}

export default App;
