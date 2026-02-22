import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCardApplication } from '../context/CardApplicationContext';
import { Filter, ArrowRight } from 'lucide-react';
import { creditCards } from '../data/cardsData';

function CardsCatalog() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { selectCard } = useCardApplication();

  const handleApplyCard = (cardId) => {
    selectCard(cardId);
    if (user) {
      navigate('/apply-card');
    } else {
      navigate('/login');
    }
  };

  const handleSeeIfPrequalified = (cardId) => {
    selectCard(cardId);
    if (user) {
      navigate('/apply-card');
    } else {
      navigate('/login');
    }
  };

  const handleLoginRequired = () => {
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      <nav className="bg-gradient-to-r from-blue-900 to-blue-800 border-b border-blue-700 px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-yellow-500 rounded-md flex items-center justify-center">
              <div className="w-6 h-6 bg-yellow-600 rounded transform rotate-45"></div>
            </div>
            <span className="text-white font-semibold text-xl">synchrony</span>
          </div>

          {user && (
            <button
              onClick={() => navigate(user.type === 'new' ? '/dashboard/new' : '/dashboard/existing')}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition"
            >
              Login to Account
            </button>
          )}
        </div>
      </nav>

      <div className="container mx-auto px-4 py-12">
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Find the right card to fit your needs
          </h1>
          <p className="text-gray-600 max-w-2xl">
            If you're looking to build your credit, capitalize on benefits or finance a project, our catalog of credit cards will have a great option for you.
          </p>
        </div>

        <div className="flex items-center justify-between mb-8">
          <p className="text-gray-700 font-semibold">Showing {creditCards.length} card options</p>
          <button className="flex items-center space-x-2 border-2 border-gray-300 px-4 py-2 rounded-lg hover:bg-gray-50 transition">
            <Filter className="w-5 h-5 text-gray-600" />
            <span className="text-gray-700">Filter by category</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {creditCards.map((card) => (
            <div
              key={card.id}
              className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-all p-6 border border-gray-200"
            >
              <div className="flex items-start space-x-4 mb-4">
                <img
                  src={card.image}
                  alt={card.name}
                  className="w-24 h-16 object-cover rounded-lg"
                />
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">{card.name}</h3>
                  <p className="text-sm text-gray-600 mt-1">{card.description}</p>
                </div>
              </div>

              <p className="text-sm text-gray-600 mb-4 border-t border-gray-200 pt-4">
                {card.fullDescription.split('\n').map((line, idx) => (
                  <span key={idx}>
                    {line}
                    {idx < card.fullDescription.split('\n').length - 1 && <br />}
                  </span>
                ))}
              </p>

              <div className="flex items-center space-x-3 mt-6">
                <button
                  onClick={() => handleApplyCard(card.id)}
                  className={`flex-1 ${card.buttonColor} text-gray-900 font-bold py-3 rounded-lg transition flex items-center justify-center space-x-2`}
                >
                  <span>Apply</span>
                </button>

                {card.id === 2 || card.id === 5 || card.id === 6 ? (
                  <button
                    onClick={() => handleSeeIfPrequalified(card.id)}
                    className="flex-1 border-2 border-gray-800 text-gray-800 font-bold py-3 rounded-lg hover:bg-gray-50 transition"
                  >
                    See if you prequalify
                  </button>
                ) : null}
              </div>

              <button
                className="w-full mt-3 text-blue-600 hover:text-blue-800 text-sm font-semibold transition"
              >
                Get details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default CardsCatalog;
