import { useNavigate } from 'react-router-dom';
import { useCardApplication } from '../context/CardApplicationContext';
import { useAuth } from '../context/AuthContext';
import { selectedCardData } from '../data/cardsData';

function CardApplicationThankYou() {
  const navigate = useNavigate();
  const { applicationData, resetApplication } = useCardApplication();
  const { user } = useAuth();
  const card = selectedCardData[applicationData.selectedCard];

  const handleOkay = () => {
    resetApplication();
    if (user && user.type === 'new') {
      navigate('/dashboard/new');
    } else if (user && user.type === 'existing') {
      navigate('/dashboard/existing');
    } else {
      navigate('/cards');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg p-12 text-center">
        <div className="mb-8">
          <img
            src={card?.image}
            alt={card?.title}
            className="w-32 h-24 object-cover rounded-lg mx-auto mb-6"
          />
        </div>

        <h1 className="text-4xl font-bold text-gray-900 mb-6">Thank you</h1>

        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 mb-8">
          <p className="text-gray-800 text-lg mb-4">
            Thank you for applying for the <span className="font-bold">{card?.title}</span>. You will receive a written explanation within 10 business days. If you have provided us with a valid email address, you may receive a response by email within 3-4 days.
          </p>

          <div className="mt-6 pt-6 border-t border-blue-200">
            <p className="text-gray-700 font-semibold mb-2">Your request reference number is:</p>
            <p className="text-3xl font-bold text-blue-600">{applicationData.referenceNumber}</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-lg p-6 mb-8 text-left text-xs text-gray-700 space-y-4">
          <p>
            <span className="text-gray-900 font-semibold">*</span>Subject to credit approval. 2% CASH BACK REWARDS: Valid on net purchases (less credits, returns and adjustments) of goods and services made with a Synchrony Premier World Mastercard. Cash back earned will be credited to cardmember's account as a statement credit. Other rate and fee terms apply. See below for details.
          </p>

          <p>
            <span className="text-gray-900 font-semibold">*NO ANNUAL FEE:</span> New Accounts as of January 1, 2026. Variable Purchase APR 17.49%, 26.49%, or 33.24%. Variable Cash Advance APR 20.49% or 33.24%. Penalty APR up to 35.99%. Variable Balance Transfer APR 20.49% or 36.24% and 5% fee ($15 min). Variable Penalty APR 27.49%, 36.49%, or 36.50%. Charges 5.3% Foreign Transaction Fee is 3%.
          </p>

          <p>
            The Synchrony Mastercard is issued by Synchrony Bank pursuant to a license by Mastercard International Incorporated. Mastercard, World, Mastercard World and Priceless are registered trademarks, and the circles design is a trademark of Mastercard International Incorporated. © 2026
          </p>
        </div>

        <button
          onClick={handleOkay}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition inline-block"
        >
          Okay
        </button>
      </div>
    </div>
  );
}

export default CardApplicationThankYou;
