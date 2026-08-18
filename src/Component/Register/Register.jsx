  import { useState } from "react";
  import React from "react";
  import axios from "axios";
  import { useNavigate } from "react-router-dom";
  import Joi from "joi";

  export default function Register() {
    const [user, setUser] = useState({
      first_name: "",
      last_name: "",
      age: "",
      email: "",
      password: "",
    });

    const [error, setError] = useState("");
    const [errorList, setErrorList] = useState([]);
    const [loading, setLoading] = useState(false);
    let navigate = useNavigate();

    function validateRegisterForm() {
      let scheme = Joi.object({
        first_name: Joi.string().min(3).max(10).required(),
        last_name: Joi.string().min(3).max(10).required(),
        age: Joi.number().min(16).max(80).required(),
        
        password: Joi.string().min(4).required(),
      });
      return scheme.validate(user, { abortEarly: false });
    }

    function getUserData(e) {
      let myUser = { ...user };
      if (e.target.name === "age") myUser.age = Number(e.target.value);
      else myUser[e.target.name] = e.target.value;
      setUser(myUser);
    }

    async function sendUserDataToApi() {
      try {
        // POST على db.json
        await  axios.post("http://localhost:3001/users", user);
        setLoading(false);
        navigate("/login");
      } catch (err) {
        setLoading(false);
        setError(err.message || "Error occurred");
      }
    }

    function submitRegisterForm(e) {
      e.preventDefault();
      setLoading(true);
      setErrorList([]);
      setError("");

      let validation = validateRegisterForm();
      if (validation.error) {
        setLoading(false);
        setErrorList(validation.error.details);
        return;
      }
      sendUserDataToApi();
    }

    return (
      <div className="register-form w-75 mx-auto pt-5">
        <h3 className="my-4">Register Form</h3>

        {error && <p className="text-danger pb-3">{error}</p>}

        {errorList.map((err, index) => (
          <p className="text-danger"key={index}> {err.message} </p>
        ))}

        <form onSubmit={submitRegisterForm} className="inputs w-100">
          <label htmlFor="first_name">FirstName :</label>
          <input
            onChange={getUserData}
            name="first_name"
            className="form-control my-2 pt-2 mb-4"
            type="text"
            id="first_name"
          />

          <label htmlFor="last_name">LastName :</label>
          <input
            onChange={getUserData}
            name="last_name"
            className="form-control my-2 pt-2 mb-4"
            type="text"
            id="last_name"
          />

          <label htmlFor="age">Age :</label>
          <input
            onChange={getUserData}
            name="age"
            className="form-control my-2 pt-2 mb-4"
            type="number"
            id="age"
          />

          <label htmlFor="email">Email :</label>
          <input
            onChange={getUserData}
            name="email"
            className="form-control my-2 pt-2 mb-4"
            type="email"
            id="email"
          />

          <label htmlFor="password">Password :</label>
          <input
            onChange={getUserData}
            name="password"
            className="form-control my-2 pt-2 mb-4"
            type="password"
            id="password"
          />

          <button disabled={loading} type="submit" className="btn btn-info my-2">
            {loading ? <i className="fas fa-spinner fa-spin"></i> : "Register"}
          </button>
        </form>
      </div>
    );
  }
