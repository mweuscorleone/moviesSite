import React, { Component } from 'react';
import './App.css';
import { render } from '@testing-library/react';
import Person from './Person/Person';
class App extends Component{

  state = {
    persons : [
      {name: "MweusCorleone",
      age: 28
      },
      {name: "Veria Taggi",
       age: 26
      },
      {
        name: "Mary Josia",
        age: 24
      },
      { 
        name: "Janeth Jackson",
        age: 50

      }
    ]
  };

  switchNameHandler = () =>{
    // console.log('clicked!');
    this.setState( {
      persons : [
      {name: "Mweus Computers",
      age: 29
      },
      {name: "Veria Taggi",
       age: 26
      },
      {
        name: "Mary Josia",
        age: 24
      },
      { 
        name: "Janeth Jackson",
        age: 60

      }
    ]
    } );
  }
render() {
  return (
    <div className="App">
      <h1>Hi, I'm React App</h1>  
      <button onClick={this.switchNameHandler}>Switch Name</button>
       <Person name={this.state.persons[0].name} age={this.state.persons[0].age}/>
      <Person name={this.state.persons[1].name} age={this.state.persons[1].age}>My Hobbies: Racing</Person>
       <Person  name={this.state.persons[2].name} age={this.state.persons[2].age}/>
        <Person  name={this.state.persons[3].name} age={this.state.persons[3].age}/>
     </div>
     
   );

  //return React.createElement('div', {className:'App'}, React.createElement('h1',null, 'Hi, I\'m Developing React App'));
}
}

  


export default App;
