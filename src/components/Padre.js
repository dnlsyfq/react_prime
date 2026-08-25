import Hijo from "./Hijo";
const { Component } = require("react");



export default class Padre extends Component {
  render() {
    return (
        <div>
            <h1>Soy un componente padre</h1>
            <Hijo Titulo="Soy el título del hijo"/>
        </div>
    );
  }
}