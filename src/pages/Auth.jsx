import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Sprout } from 'lucide-react';

export function Login() {
    const navigate = useNavigate();

    const handleLogin = (e) => {
        e.preventDefault();
        // Simulate login
        navigate('/app');
    };

    return (
        <div className="min-h-screen bg-nature-50 flex flex-col justify-center sm:px-6 lg:px-8">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-6">
                    <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-nature-900">
                        <Sprout className="w-8 h-8 text-earth-500" />
                        <span>Agri<span className="text-earth-500">Smart</span></span>
                    </Link>
                </div>
                <h2 className="text-center text-3xl font-extrabold text-nature-900">Sign in to your account</h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow-sm border border-nature-200 sm:rounded-xl sm:px-10">
                    <form className="space-y-6" onSubmit={handleLogin}>
                        <div>
                            <label className="block text-sm font-medium text-nature-700">Email address</label>
                            <div className="mt-1">
                                <input required type="email" className="appearance-none block w-full px-3 py-2 border border-nature-300 rounded-md shadow-sm placeholder-nature-400 focus:outline-none focus:ring-earth-500 focus:border-earth-500 sm:text-sm" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-nature-700">Password</label>
                            <div className="mt-1">
                                <input required type="password" className="appearance-none block w-full px-3 py-2 border border-nature-300 rounded-md shadow-sm placeholder-nature-400 focus:outline-none focus:ring-earth-500 focus:border-earth-500 sm:text-sm" />
                            </div>
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="flex items-center">
                                <input id="remember-me" type="checkbox" className="h-4 w-4 text-earth-600 focus:ring-earth-500 border-nature-300 rounded" />
                                <label htmlFor="remember-me" className="ml-2 block text-sm text-nature-900">Remember me</label>
                            </div>
                            <div className="text-sm">
                                <a href="#" className="font-medium text-earth-600 hover:text-earth-500">Forgot password?</a>
                            </div>
                        </div>

                        <div>
                            <button type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-earth-600 hover:bg-earth-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-earth-500">
                                Sign in
                            </button>
                        </div>
                    </form>
                    <div className="mt-6 text-center">
                        <p className="text-sm text-nature-600">Don't have an account? <Link to="/signup" className="font-medium text-earth-600 hover:text-earth-500">Sign up</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export function Signup() {
    const navigate = useNavigate();

    const handleSignup = (e) => {
        e.preventDefault();
        navigate('/app');
    };

    return (
        <div className="min-h-screen bg-nature-50 flex flex-col justify-center sm:px-6 lg:px-8 py-12">
            <div className="sm:mx-auto sm:w-full sm:max-w-md">
                <div className="flex justify-center mb-6">
                    <Link to="/" className="flex items-center gap-2 text-2xl font-bold text-nature-900">
                        <Sprout className="w-8 h-8 text-earth-500" />
                        <span>Agri<span className="text-earth-500">Smart</span></span>
                    </Link>
                </div>
                <h2 className="text-center text-3xl font-extrabold text-nature-900">Create a new account</h2>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
                <div className="bg-white py-8 px-4 shadow-sm border border-nature-200 sm:rounded-xl sm:px-10">
                    <form className="space-y-6" onSubmit={handleSignup}>
                        <div>
                            <label className="block text-sm font-medium text-nature-700">Full Name</label>
                            <div className="mt-1">
                                <input required type="text" className="appearance-none block w-full px-3 py-2 border border-nature-300 rounded-md shadow-sm placeholder-nature-400 focus:outline-none focus:ring-earth-500 focus:border-earth-500 sm:text-sm" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-nature-700">Email address</label>
                            <div className="mt-1">
                                <input required type="email" className="appearance-none block w-full px-3 py-2 border border-nature-300 rounded-md shadow-sm placeholder-nature-400 focus:outline-none focus:ring-earth-500 focus:border-earth-500 sm:text-sm" />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-nature-700">Farm Role</label>
                            <div className="mt-1">
                                <select className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-nature-300 focus:outline-none focus:ring-earth-500 focus:border-earth-500 sm:text-sm rounded-md border text-nature-900">
                                    <option>Farmer</option>
                                    <option>Agronomist</option>
                                    <option>Farm Admin</option>
                                </select>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-nature-700">Password</label>
                            <div className="mt-1">
                                <input required type="password" className="appearance-none block w-full px-3 py-2 border border-nature-300 rounded-md shadow-sm placeholder-nature-400 focus:outline-none focus:ring-earth-500 focus:border-earth-500 sm:text-sm" />
                            </div>
                        </div>

                        <div>
                            <button type="submit" className="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-earth-600 hover:bg-earth-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-earth-500">
                                Register Farm
                            </button>
                        </div>
                    </form>
                    <div className="mt-6 text-center">
                        <p className="text-sm text-nature-600">Already have an account? <Link to="/login" className="font-medium text-earth-600 hover:text-earth-500">Sign in</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
