import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";  // For redirection

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        const mode = localStorage.getItem("authMode");
        if (mode) {
            setIsLogin(mode === "login");
        }
    }, []);

    const handleToggle = () => {
        const newMode = !isLogin;
        setIsLogin(newMode);
        localStorage.setItem("authMode", newMode ? "login" : "register");
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const storedUser = JSON.parse(localStorage.getItem("user"));
        
        if (storedUser && storedUser.email === email && storedUser.password === password) {
            localStorage.setItem("isAuthenticated", "true");
            navigate("/home"); // Redirect to home page
        } else {
            alert("Invalid credentials!");
        }
    };

    const handleRegister = (e) => {
        e.preventDefault();
        
        const userData = { fullName, email, password };
        localStorage.setItem("user", JSON.stringify(userData));
        
        localStorage.setItem("isAuthenticated", "true");
        navigate("/home"); 
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-black text-white">
            <div className="w-full max-w-md px-6">
                <h2 className="text-3xl font-semibold mb-2">
                    {isLogin ? "Welcome back" : "Create account"}
                </h2>
                <p className="text-gray-400 mb-8">
                    {isLogin ? "Sign in to continue" : "Sign up to get started"}
                </p>

                {!isLogin && (
                    <div className="mb-6">
                        <input
                            type="text"
                            placeholder="Full Name"
                            className="w-full bg-transparent border-b border-gray-600 focus:outline-none focus:border-white py-2 text-white placeholder-gray-500"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                        />
                    </div>
                )}

                <div className="mb-6">
                    <input
                        type="email"
                        placeholder="Email"
                        className="w-full bg-transparent border-b border-gray-600 focus:outline-none focus:border-white py-2 text-white placeholder-gray-500"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                </div>

                <div className="mb-6">
                    <input
                        type="password"
                        placeholder="Password"
                        className="w-full bg-transparent border-b border-gray-600 focus:outline-none focus:border-white py-2 text-white placeholder-gray-500"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />
                </div>

                {isLogin && (
                    <div className="flex items-center justify-between mb-8 text-sm text-gray-400">
                        <label className="flex items-center gap-2">
                            <input type="checkbox" className="accent-white" />
                            Remember me
                        </label>
                        <button className="hover:text-white transition">
                            Forgot password?
                        </button>
                    </div>
                )}

                <button
                    onClick={isLogin ? handleLogin : handleRegister}
                    className="w-full bg-white text-black py-3 rounded-md font-semibold hover:bg-gray-200 transition"
                >
                    {isLogin ? "Sign In" : "Sign Up"}
                </button>

                <p className="text-center text-gray-400 mt-6 text-sm">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{" "}
                    <span
                        onClick={handleToggle}
                        className="text-white cursor-pointer hover:underline"
                    >
                        {isLogin ? "Sign up" : "Sign in"}
                    </span>
                </p>
            </div>
        </div>
    );
};

export default Login;
