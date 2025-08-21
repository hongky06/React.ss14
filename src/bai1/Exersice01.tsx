import React, { Component } from 'react'


type userName = {
    name : string
}
export default class Exersice01 extends Component<Record<string , never> , userName  > {
    constructor (props : Record<string , never> ) {
        super(props)
        this.state = {
            name : "do hong ky"
        }
    }
  render() {
    return (
      <div>
        <h2>{this.state.name}</h2>
      </div>
    )
  }
}
