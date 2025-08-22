import logo from './logo.svg';
import './App.css';
import { useState } from 'react';
import { NotificationContainer, NotificationManager } from 'react-notifications';
import { tabs } from './tabs';

function App() {
  let [todoitem,settodoitem]=useState([]);
  let [activeContent,setActiveContent]=useState(0);
  let getData=(event)=>{
      let x=event.target.todoname.value
      if(!todoitem.includes(x)){
          let finalitemlist=[...todoitem,x];
          settodoitem(finalitemlist)
      }
      else{
        alert("ToDo name already exits...")
      }
      event.preventDefault();
  }
    let list=todoitem.map((value,index)=>{
      return(
        <ToDoName value={value} index={index} todoitem={todoitem} settodoitem={settodoitem}/>
      );
    })
  return (
    <div className="App">
      <div className='tabsouter'>
          <h1>Active Tabs System</h1>
          <ul>
            {tabs.map((obj,index)=>{
                return(
                  <li><button className={activeContent==index?'activeButton':''} onClick={()=>{setActiveContent(index)}}>{obj.title}</button></li>
                )
            })}
          </ul>
          <p>{tabs[activeContent].description}</p>
          
      </div>
      <div className='todolist'>
            <h1>ToDo List</h1>
            <form onSubmit={getData}>
              <input type='text' placeholder='Add your ToDo here...' name='todoname'></input>
              <button>Save</button>
            </form>
            <div className='todoitem'>
                <ul>
                  {list}
                </ul>
            </div>
           
      </div>
    </div>
  );
}

function ToDoName({value,index,todoitem,settodoitem}){
  let[status,setStatus]=useState(false);
  let update=()=>{
      todoitem.filter((val,i)=>{
        let updateList=todoitem.filter((v,i)=>{
          return i!==index
        });
        settodoitem(updateList)
      })
  }
    return(
      <li className={(status)?'linethrough':''} onDoubleClick={()=>{setStatus(!status)}}>{index+1}.&nbsp;{value}<span onClick={update}>&times;</span></li>
    );
}

export default App;
