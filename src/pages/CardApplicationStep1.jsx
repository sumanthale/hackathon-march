import { useNavigate } from 'react-router-dom';
import { useCardApplication } from '../context/CardApplicationContext';
import { selectedCardData } from '../data/cardsData';
import CardApplicationLayout from '../components/CardApplicationLayout';
import { Info, Lock } from 'lucide-react';

function CardApplicationStep1() {
  const navigate = useNavigate();
  const { applicationData, updateApplicationData, nextStep, previousStep } = useCardApplication();
  const card = selectedCardData[applicationData.selectedCard];

  const handleContinue = () => {
    if (applicationData.ssn && applicationData.phone) {
      nextStep();
      navigate('/apply-card/step2');
    }
  };

  const handleNoPhoneClick = () => {
    updateApplicationData({ phone: 'NO_PHONE' });
    nextStep();
    navigate('/apply-card/step2');
  };

  const handleBack = () => {
    previousStep();
    navigate('/cards');
  };

  return (
    <CardApplicationLayout
      currentStep={1}
      totalSteps={4}
      onBack={handleBack}
      cardTitle={card?.title}
    >
      <div className="text-center mb-8">
        <img
          src={card?.image}
          alt={card?.title}
          className="w-24 h-16 object-cover rounded-lg mx-auto mb-4"
        />
        <h1 className="text-3xl font-bold text-gray-900">Apply for the</h1>
        <h2 className="text-3xl font-bold text-gray-900 mt-2">{card?.title}</h2>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-blue-900 text-sm">
          Please read our <span className="font-semibold">Terms & Conditions</span> before proceeding.
        </p>
      </div>

      <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6 flex items-start space-x-3">
        <Info className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
        <p className="text-yellow-900 text-sm">
          If you froze your credit, you'll need to remove the freeze before applying.
        </p>
      </div>

      <h3 className="text-2xl font-bold text-gray-900 mb-2">Let's begin by finding your info.</h3>
      <p className="text-gray-600 text-sm mb-6">All fields are required unless stated otherwise.</p>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <p className="text-gray-700 text-sm">
          We can prefill some of this request like your name, address, and contact info for you.
        </p>
      </div>

      <div className="space-y-6 mb-8">
        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            <div className="flex items-center space-x-2">
              <Lock className="w-5 h-5 text-gray-600" />
              <span>Last 4 digits of your SSN</span>
            </div>
          </label>
          <input
            type="password"
            value={applicationData.ssn}
            onChange={(e) => updateApplicationData({ ssn: e.target.value })}
            placeholder="••••"
            maxLength="4"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <p className="text-gray-600 text-xs mt-2">
            By providing your social security number, Synchrony will attempt to find your information to expedite your request.
          </p>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Mobile Phone Number</label>
          <input
            type="tel"
            value={applicationData.phone}
            onChange={(e) => updateApplicationData({ phone: e.target.value })}
            placeholder="(555) 123-4567"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <p className="text-gray-600 text-xs mt-2">
            You consent to Synchrony Bank sending you a one-time text to the mobile phone number you have provided. Standard text messaging rates may apply.
          </p>
        </div>
      </div>

      <div className="bg-gray-100 p-3 rounded-lg mb-6 text-xs text-gray-700">
        <p>
          By clicking "Continue", you are accepting our terms and conditions located at <span className="font-semibold">Online Usage Agreement</span>.
        </p>
      </div>

      <button
        onClick={handleContinue}
        disabled={!applicationData.ssn || !applicationData.phone}
        className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-300 text-gray-900 font-bold py-3 rounded-lg transition mb-4"
      >
        CONTINUE
      </button>

      <button
        onClick={handleNoPhoneClick}
        className="w-full text-gray-700 hover:text-gray-900 font-semibold py-3"
      >
        I don't have a mobile phone number
      </button>
    </CardApplicationLayout>
  );
}

export default CardApplicationStep1;
