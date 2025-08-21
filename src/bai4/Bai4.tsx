import React, { Component } from 'react'
interface State {
  message: string;
}
export default class Bai4 extends Component <Record<string,never> , State > {
 constructor(props: Record<string,never> ) {
    super(props);
    this.state = { message: "Học code để đi làm" };
  }

  handleChange = () => {
    this.setState({ message: "Học code sẽ thành công. Cố lên!!!" });
  };

  shouldComponentUpdate(): boolean {
    return false; 
  }

  render() {
    return (
      <>
        <h1>{this.state.message}</h1>
        <button onClick={this.handleChange}>Change state</button>
      </>
    );
  }
}
