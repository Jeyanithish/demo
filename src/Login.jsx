import { useState } from "react";

function Login() {

    const [pwd1, setpwd1] = useState("");
    const [pwd2, setpwd2] = useState("");
    const [same, setsame] = useState(true);

    function handlepwd1(e) {
        setpwd1(e.target.value);
    }

    function handlepwd2(e) {
        setpwd2(e.target.value);
        if (pwd1 == e.target.value){
            setsame(true);
        }
        else
        {
            setsame(false);
        }
    }
    function handlesame(){

    }
    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-6">

                    <form className="border p-4 rounded shadow">

                        <div className="mb-3">
                            <label className="form-label">
                                Email address
                            </label>

                            <input
                                type="email"
                                className="form-control"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Password
                            </label>

                            <input
                                value={pwd1}
                                onChange={handlepwd1}
                                type="password"
                                className="form-control"
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">
                                Re-enter Password
                            </label>

                            <input
                                value={pwd2}
                                onChange={handlepwd2}
                                // onchange={handlesame}
                                type="password"
                                className="form-control"
                            />
                        </div>

                        <div className="mb-3 form-check">

                            <input
                                type="checkbox"
                                className="form-check-input"
                            />

                            <label className="form-check-label">
                                I Agree
                            </label>

                        </div>

                        <button
                            type="submit"
                            className="btn btn-primary w-100"
                        >
                            Create Account
                        </button>

                    </form>

                </div>

            </div>
            {!same && <p>Incorrect</p>}

        </div>
    );
}

export default Login;