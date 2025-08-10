import React, {useState} from 'react'




export default function TextForm(props) {
   
    const handleUpClick = ()=>
    {
        console.log("Uppercase was Clicked");


        let newText=text.toLocaleUpperCase();
        setText(newText);
        props.showAlert("Converted to Uppercase!", "success")
    }

    const handleLoClick = ()=>
    {
        let newText1=text.toLocaleLowerCase();
        setText(newText1);
        props.showAlert("Converted to Lowercase!", "success")
    }
    const handleClearClick = ()=>
    {
            let newText2='';
            setText(newText2);
    }

    const handleOnChange= (event)=>
    {
        console.log("OnChange");


        setText(event.target.value)
    }
    


    const [text, setText]= useState("");

    // text="new text";  //wrong way to change the state
    // setText("New Text") //correct Way to change the state

  return (

    <>
    <div>
            <div className="mb-3" >
            
             <h1 style={{color:props.mode === 'dark' ? 'white':'black'} }>{props.heading}</h1>
            <label htmlFor="exampleFormControlTextarea1" className="form-label" style={{color:props.mode === 'dark' ? 'white':'black'} }>Example textarea</label>
            <textarea className="form-control" value={text} onChange={handleOnChange} id="exampleFormControlTextarea1" style= {{backgroundColor: props.mode === 'dark' ? '#13466e':'white',color:props.mode === 'dark' ? 'white':'black'}} rows="8"></textarea>
            </div>
            <button disabled ={text.length===0} className="btn btn-primary mx-2 my-1" onClick={handleUpClick}>Convert To UpperCase</button>
            <button disabled ={text.length===0} className="btn btn-primary mx-2 my-1" onClick={handleLoClick}>Convert To LowerCase</button>
            <button disabled ={text.length===0} className="btn btn-primary mx-2 my-1" onClick={handleClearClick}>Clear Text</button>

            
    </div>
    <div className="container my-3" style= {{color:props.mode === 'dark' ? 'white':'black'} } >
        <h1>Your Text Summary</h1>
        <p>{text.split(" ").filter((element)=>{return element.length!==0}).length} words and {text.length} characters</p>
        <p>{0.008*text.split(" ").length} Minutes read </p>
        <h2>Preview </h2>
        <p>{text}</p>
        <p>{text.length>0?text:"Nothing to Preview!"}</p>
    </div>
    </>
  )
}
