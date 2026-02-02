import './App.css';
import './style.css';
import {useState} from 'react';
import List from './List.jsx';
import Post from './Post.jsx';
import data from './database.js';

function App() {
  const[state, setState] = useState({content : "post", article : {title: data.title, category: data.category, date: data.date, content : data.content}})
  
  function changeState(){
    if(state.content === "list") {
      setState.content(post)
    }
    else {
      setState.content(list)
    }
  }
  
  if(state.content === "list") {
    return (
      <List data = {data}/>
    );    
  }
  else {
    return (
      <>
        <a href="index.html" className="back-link" onClick={changeState}>← Retour à l'accueil</a>
        <Post object = {state.article}/>
      </>
    );
  }
}
export default App