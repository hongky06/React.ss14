import React, { Component } from "react";
type trangthai = {
  name: string;
};
export default class Component_React extends Component<Record<string, never>,trangthai> {
  constructor(props: Record<string, never>) {
    // props : là những dữ liệu từ cha xang com
    super(props);
    // để sử dùng các hàm của cha .: this .
    this.state = {
      name: "do hong ky",
    };
  }

  daclick = () => {
    this.setState((prevState) => ({
      name: prevState.name === "do hong ky" ? "kakaka" : "do hong ky",
    }));
  };

  render() {
    return (
      <div>
        <h3> Company : {this.state.name} </h3>
        <button onClick={this.daclick}>clcik</button>
      </div>
    );
  }
}
