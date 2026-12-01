import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Login.css";

let data = {
    username: "kutty",
    pswd: "1234"
};

const Login = () => {

    const [userData, setUserData] = useState({
        username: "",
        pswd: "",
        email: "",
        agree: false
    });

    const [preview, setPreview] = useState(null);
    const [message, setMessage] = useState("");

    const navigate = useNavigate();

    const handleImage = (event) => {
        const files = event.target.files;

        if (files[0]) {
            setPreview(URL.createObjectURL(files[0]));
        }
    };

    const authentication = (data, currentData) => {
        return (
            data.username === currentData.username &&
            data.pswd === currentData.pswd
        );
    };

    const onSubmitHandler = (event) => {
        event.preventDefault();

        if (!userData.username || !userData.pswd) {
            setMessage("Please fill all required fields");
        } else {
            let result = authentication(data, userData);

            if (result) {
                navigate("/home");
            } else {
                setMessage("Invalid Details");
            }
        }
    };

    const onChange_ = (event) => {

        if (event.target.type === "checkbox") {
            setUserData({
                ...userData,
                agree: event.target.checked
            });
        } else {
            setUserData((prev) => ({
                ...prev,
                [event.target.name]: event.target.value
            }));
        }

        setMessage("");
    };

    return (
        <div id="Form">

            <h1 className="bg-info p-3"
                style={{ position: "relative", height: "120px" }}>

                Registration Form

                {preview && (
                    <img
                        src={preview}
                        alt="Preview"
                        id="img"
                        style={{
                            width: "100px",
                            height: "100%",
                            position: "absolute",
                            top: "0px",
                            right: "0px"
                        }}
                    />
                )}

            </h1>

            <form onSubmit={onSubmitHandler}>

                <div className="mb-3 mt-3">
                    <label className="form-label">Username:</label>
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Enter Username"
                        name="username"
                        value={userData.username}
                        onChange={onChange_}
                    />
                </div>

                <div className="mb-3 mt-3">
                    <label className="form-label">Email:</label>
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Enter email"
                        name="email"
                        value={userData.email}
                        onChange={onChange_}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Password:</label>
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Enter password"
                        name="pswd"
                        value={userData.pswd}
                        onChange={onChange_}
                    />
                </div>

                <div className="mb-3">
                    <label className="form-label">Profile Image:</label>
                    <input
                        type="file"
                        accept="image/*"
                        className="form-control"
                        onChange={handleImage}
                    />
                </div>

                <div className="mb-3">
                    <label>
                        <input
                            type="checkbox"
                            className="form-check-input me-2"
                            name="agree"
                            checked={userData.agree}
                            onChange={onChange_}
                        />
                        Remember me

                        {userData.agree ? (
                            <span className="mx-3 btn btn-success">
                                Agreed
                            </span>
                        ) : (
                            <span className="mx-3 btn btn-danger">
                                Not Agreed
                            </span>
                        )}
                    </label>
                </div>

                <button type="submit" className="btn btn-primary">
                    Submit
                </button>

                {message && (
                    <div className="alert alert-danger mt-3">
                        <strong>Error!</strong> {message}
                    </div>
                )}

            </form>
        </div>
    );
};

export default Login;