import { useState } from "react";
import authService from "../services/authService";

function Register() {
   
    const[formData, setFormData] = useState({username:"", password:""});

    const[message, setMessage] = useState("");

    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });
    };

    const handleSubmit = async(e)=>{
        e.preventDefault();
        try{
            await authService.register(formData);
            setMessage("Registration Successful");
            setFormData({
                username:"",
                password:""
            });
        }
        catch{
            setMessage("Registration Failed");
        }
    };

    return (

       <div className="row justify-content-center">

            <div className="col-md-5">

                <div className="card shadow">

                    <div className="card-body">

                        <h2 className="mb-4 text-center">
                            Register
                        </h2>

                        {message && (

                            <div className="alert alert-info">

                                {message}

                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div className="mb-3">

                                <label className="form-label">

                                    Username

                                </label>

                                <input
                                    type="text"
                                    className="form-control"
                                    name="username"
                                    value={formData.username}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <div className="mb-3">

                                <label className="form-label">

                                    Password

                                </label>

                                <input
                                    type="password"
                                    className="form-control"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    required
                                />

                            </div>

                            <button
                                className="btn btn-success w-100"
                            >
                                Register
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Register;