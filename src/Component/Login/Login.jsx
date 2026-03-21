import { useState } from "react";
import React from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Joi from "joi";

export default function Login({ setUserData }) {
  const [user, setUser] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [errorList, setErrorList] = useState([]);
  const [loading, setLoading] = useState(false);

  let navigate = useNavigate();

  function validateLoginForm() {
    const scheme = Joi.object({
      email: Joi.string()
        .email({ tlds: { allow: ["com", "net"] } })
        .required(),
      password: Joi.string().min(4).required(),
    });
    return scheme.validate(user, { abortEarly: false });
  }

  function getUserData(e) {
    const myUser = { ...user };
    myUser[e.target.name] = e.target.value;
    setUser(myUser);
  }

  async function sendUserDataToApi() {
    try {
      const { data } = await axios.get(
        `http://localhost:3000/users?email=${user.email}&password=${user.password}`
      );

      if (data.length > 0) {
        // User موجود
        localStorage.setItem("userData", JSON.stringify(data[0]));
        setUserData(data[0]);
        navigate("/");
      } else {
        setError("Email or Password is incorrect");
      }
      setLoading(false);
    } catch (err) {
      setError("Something went wrong");
      setLoading(false);
    }
  }

  function submitLoginForm(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setErrorList([]);

    const validation = validateLoginForm();

    if (validation.error) {
      setErrorList(validation.error.details);
      setLoading(false);
    } else {
      sendUserDataToApi();
    }
  }

  return (
    <div className="register-form w-75 mx-auto pt-5">
      <h3 className="my-4">Login Form</h3>

      {error && <p className="text-danger pb-3">{error}</p>}

      {errorList.map((errItem, index) => (
        <p className="text-danger" key={index}>
          {errItem.message}
        </p>
      ))}

      <form onSubmit={submitLoginForm} className="inputs w-100">
        <label htmlFor="email">Email :</label>
        <input
          onChange={getUserData}
          name="email"
          className="form-control my-2 pt-2 mb-4"
          type="email"
          id="email"
          value={user.email}
        />

        <label htmlFor="password">Password :</label>
        <input
          onChange={getUserData}
          name="password"
          className="form-control my-2 pt-2 mb-4"
          type="password"
          id="password"
          value={user.password}
        />

        <button type="submit" className="btn btn-info my-2">
          {loading ? <i className="fas fa-spinner fa-spin"></i> : "Login"}
        </button>
      </form>
    </div>
  );
}
