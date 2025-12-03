import { React } from 'react';
import './App.scss';
import Shapes from './components/Shapes';

const App = ({ state: { count, refreshID }}) =>
	<div className="App">
		<div>Count: { count }</div>
		<div> <button>hi there this is me </button> </div>
		<Shapes/>
		<div>Refresh ID: { refreshID }</div>
	</div>;

export default App;
