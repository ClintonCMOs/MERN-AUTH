import React from "react";
import { Link } from "react-router-dom";
const Home = ({ user, error }) => {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md border border-gray-300">
        {error && <p className="text-red-500 mb-4 text-sm">{error}</p>}
        {user ? (
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Welcome, {user.username}
            </h2>
            <p className="text-gray-600">Email: {user.email}</p>
          </div>
        ) : (
          <div>
            <h2 className="text-2xl font-bold mb-4 text-gray-800">Welcome!</h2>
            <p className="text-gray-600">
              Please log in or register to continue.
            </p>
            <div className="flex flex-col">
              <Link
                to="/login"
                className="w-full bg-blue-500 hover:bg-blue-700 text-white text-center font-bold py-2 px-4 rounded mt-4"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="w-full bg-green-500 hover:bg-green-700 text-white text-center font-bold py-2 px-4 rounded mt-4"
              >
                Register
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default Home;
