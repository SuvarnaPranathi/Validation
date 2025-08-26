import React, { Component } from 'react';
import './App.css';

class App extends Component {
  constructor() {
    super();
    this.state = {
      formData: {
        firstName: "",
        lastName: "",
        email: "",
        phoneNo: "",
        country: "",
        dob: "",
        password: "",
        confirmPassword: "",
        terms: false
      },
      errMsg: {}
    };
  }

  
  handleInput = (e) => {
    const { name, type, value, checked } = e.target;
    this.setState((prevState) => ({
      formData: {
        ...prevState.formData,
        [name]: type === "checkbox" ? checked : value
      }
    }));
  };

  
  handleSubmit = (e) => {
    e.preventDefault();
    if (this.validate()) {
      alert("Registration Successful!");
    }
  };

  validate = () => {
    const { formData } = this.state;
    let newErrors = {};

    if (!formData.firstName.trim()) newErrors.firstName = "First Name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.phoneNo.trim()) newErrors.phoneNo = "Phone No is required";
    if (!formData.country) newErrors.country = "Country is required";
    if (!formData.dob.trim()) newErrors.dob = "Date of Birth is required";
    if (formData.password.length < 8) newErrors.password = "Password must have 8 characters";
    if (formData.confirmPassword !== formData.password) newErrors.confirmPassword = "Password and Confirm Password must be same";
    if (!formData.terms) newErrors.terms = "Please agree to the terms and conditions";

    this.setState({ errMsg: newErrors });
    return Object.keys(newErrors).length === 0;
  };

  render() {
    const { formData, errMsg } = this.state;
    return (
      <>
        <header>
          <div className='logo'>VALIDATION</div>
        </header>
        <section>
          <div className='content'>
            <h1>Create Account</h1>
            <form onSubmit={this.handleSubmit}>
              <div className='grid'>
                <div>
                  <label>First Name *</label>
                  <input
                    type='text'
                    name='firstName'
                    value={formData.firstName}
                    onChange={this.handleInput}
                  />
                  <p>{errMsg.firstName}</p>
                </div>
                <div>
                  <label>Last Name *</label>
                  <input
                    type='text'
                    name='lastName'
                    value={formData.lastName}
                    onChange={this.handleInput}
                  />
                  <p>{errMsg.lastName}</p>
                </div>
              </div>

              <div className='grid'>
                <div>
                  <label>Email ID *</label>
                  <input
                    type='text'
                    name='email'
                    value={formData.email}
                    onChange={this.handleInput}
                  />
                  <p>{errMsg.email}</p>
                </div>
                <div>
                  <label>Phone No *</label>
                  <input
                    type='text'
                    name='phoneNo'
                    value={formData.phoneNo}
                    onChange={this.handleInput}
                  />
                  <p>{errMsg.phoneNo}</p>
                </div>
              </div>

              <div className='grid'>
                <div>
                  <label>Select Country *</label>
                  <select
                    name='country'
                    value={formData.country}
                    onChange={this.handleInput}
                  >
                    <option value="">Select...</option>
                    <option>India</option>
                    <option>USA</option>
                    <option>UK</option>
                    <option>RUSSIA</option>
                    <option>JAPAN</option>
                    <option>CHINA</option>
                    <option>KOREA</option>
                  </select>
                  <p>{errMsg.country}</p>
                </div>
                <div>
                  <label>Date of Birth *</label>
                  <input
                    type='date'
                    name='dob'
                    value={formData.dob}
                    onChange={this.handleInput}
                  />
                  <p>{errMsg.dob}</p>
                </div>
              </div>

              <div className='grid'>
                <div>
                  <label>Password *</label>
                  <input
                    type='password'
                    name='password'
                    value={formData.password}
                    onChange={this.handleInput}
                  />
                  <p>{errMsg.password}</p>
                </div>
                <div>
                  <label>Confirm Password *</label>
                  <input
                    type='password'
                    name='confirmPassword'
                    value={formData.confirmPassword}
                    onChange={this.handleInput}
                  />
                  <p>{errMsg.confirmPassword}</p>
                </div>
              </div>

              <div className='terms'>
                <input
                  type='checkbox'
                  name='terms'
                  checked={formData.terms}
                  onChange={this.handleInput}
                />
                <label>I agree to the Terms and Conditions</label>
                <p>{errMsg.terms}</p>
              </div>

              <div className='submission'>
                <button type="submit">Register</button>
              </div>
            </form>
          </div>
        </section>
        <footer>COPYRIGHT©2025. ALL RIGHTS RESERVED</footer>
      </>
    );
  }
}

export default App;
