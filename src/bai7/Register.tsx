import React, { Component } from "react";

type User = {
  username: string;
  email: string;
  password: string;
  phone: string;
};

type State = {
  user: User[];
  form: User;
  mess: string;
};

export default class Register extends Component<object, State> {
  constructor(props: object) {
    super(props);
    this.state = {
      user: [
        {
          username: "KhacQuyen",
          email: "quyen@gmail.com",
          password: "khacquyen",
          phone: "0987654321",
        },
      ],
      form: {
        username: "",
        email: "",
        password: "",
        phone: "",
      },
      mess: "",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState((prevState) => ({
      form: {
        ...prevState.form,
        [name]: value,
      },
    }));
  };

  Submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const { username, email, password, phone } = this.state.form;

    if (!username || !email || !password) {
      this.setState({ mess: "Vui lòng điền đầy đủ thông tin!" });
      return;
    }

    const emailExists = this.state.user.some((u) => u.email === email);
    if (emailExists) {
      this.setState({ mess: "Email đã tồn tại!" });
      return;
    }

    const newUser = { username, email, password, phone };
    const updatedUsers = [...this.state.user, newUser];

    this.setState({
      user: updatedUsers,
      form: {
        username: "",
        email: "",
        password: "",
        phone: "",
      },
      mess: "Đăng ký tài khoản thành công!",
    });

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    // Focus lại input tên sinh viên
    document.querySelector<HTMLInputElement>('input[name="username"]')?.focus();
  };

  render() {
    const { username, email, password, phone } = this.state.form;
    return (
      <div style={{ maxWidth: "400px", margin: "auto" }}>
        <h2>Đăng ký tài khoản</h2>
        {this.state.mess && (
          <p
            style={{
              color: this.state.mess.includes("thành công") ? "green" : "red",
            }}
          >
            {this.state.mess}
          </p>
        )}
        <form onSubmit={this.Submit}>
          <label>Tên sinh viên</label>
          <br />
          <input
            type="text"
            name="username"
            value={username}
            onChange={this.handleChange}
          />
          <br />

          <label>Email</label>
          <br />
          <input
            type="text"
            name="email"
            value={email}
            onChange={this.handleChange}
          />
          <br />

          <label>Mật khẩu</label>
          <br />
          <input
            type="password"
            name="password"
            value={password}
            onChange={this.handleChange}
          />
          <br />

          <label>Số Điện Thoại</label>
          <br />
          <input
            type="text"
            name="phone"
            value={phone}
            onChange={this.handleChange}
          />
          <br />

          <button type="submit">Đăng ký</button>
        </form>
      </div>
    );
  }
}