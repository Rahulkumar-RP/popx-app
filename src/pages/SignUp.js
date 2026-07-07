import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./SignUp.css";

function SignUp() {
  const navigate = useNavigate();
  const [isAgency, setIsAgency] = useState("yes");
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [companyName, setCompanyName] = useState("");

  const handleCreateAccount = () => {
    const userData = {
      fullName,
      phone,
      email,
      password,
      companyName,
      isAgency,
    };
    localStorage.setItem("popxUser", JSON.stringify(userData));
    navigate("/account");
  };

  return (
    <div className="signup-container">
      <h1 className="signup-title">
        Create your <br /> PopX account
      </h1>

      <fieldset className="input-box">
        <legend>
          Full Name<span className="required">*</span>
        </legend>
        <input
          type="text"
          placeholder="Marry Doe"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
      </fieldset>

      <fieldset className="input-box">
        <legend>
          Phone number<span className="required">*</span>
        </legend>
        <input
          type="text"
          placeholder="Marry Doe"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
      </fieldset>

      <fieldset className="input-box">
        <legend>
          Email address<span className="required">*</span>
        </legend>
        <input
          type="text"
          placeholder="Marry Doe"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </fieldset>

      <fieldset className="input-box">
        <legend>
          Password<span className="required">*</span>
        </legend>
        <input
          type="text"
          placeholder="Marry Doe"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </fieldset>

      <fieldset className="input-box">
        <legend>Company name</legend>
        <input
          type="text"
          placeholder="Marry Doe"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />
      </fieldset>

      <div className="agency-row">
        <p>
          Are you an Agency?<span className="required">*</span>
        </p>
        <div className="radio-row">
          <label className="radio-option">
            <input
              type="radio"
              name="agency"
              checked={isAgency === "yes"}
              onChange={() => setIsAgency("yes")}
            />
            Yes
          </label>
          <label className="radio-option">
            <input
              type="radio"
              name="agency"
              checked={isAgency === "no"}
              onChange={() => setIsAgency("no")}
            />
            No
          </label>
        </div>
      </div>

      <button className="btn-create" onClick={handleCreateAccount}>
        Create Account
      </button>
    </div>
  );
}

export default SignUp;