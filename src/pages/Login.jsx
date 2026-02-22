import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CreditCard, ArrowRight } from 'lucide-react';

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const result = login(email, password);

    if (result.success) {
      if (result.type === 'new') {
        navigate('/dashboard/new');
      } else if (result.type === 'existing') {
        navigate('/dashboard/existing');
      }
    } else {
      setError('Invalid credentials. Try new@credit.com or existing@credit.com');
    }
  };

  const handleApplyCards = () => {
    navigate('/cards');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-blue-900">
      <nav className="bg-gradient-to-r from-blue-900 to-blue-800 border-b border-blue-700 px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
              <div className="w-6 h-6 bg-yellow-600 rounded transform rotate-45"></div>
            </div>
            <span className="text-white font-semibold text-xl">synchrony</span>
          </div>

          <button
            onClick={handleApplyCards}
            className="bg-yellow-500 hover:bg-yellow-600 text-gray-900 px-6 py-2 rounded-lg font-semibold transition flex items-center space-x-2"
          >
            <span>Apply for Cards</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </nav>

      <div className="min-h-[calc(100vh-70px)] flex items-center justify-center px-4">
        <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <CreditCard className="w-12 h-12 text-yellow-500" />
            <h1 className="text-4xl font-bold text-white">Credit Uplift Engine</h1>
          </div>
          <p className="text-blue-200">Your journey to better credit starts here</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Welcome Back</h2>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                placeholder="Enter your email"
                required
              />
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 transition"
                placeholder="Enter your password"
                required
              />
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition-colors duration-200"
            >
              Sign In
            </button>
          </form>

          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-xs text-gray-600 mb-2 font-semibold">Demo Credentials:</p>
            <p className="text-xs text-gray-600">New User: new@credit.com</p>
            <p className="text-xs text-gray-600">Existing User: existing@credit.com</p>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Login;
