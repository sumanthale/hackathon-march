import { useNavigate } from 'react-router-dom';
import { useCardApplication } from '../context/CardApplicationContext';
import { selectedCardData } from '../data/cardsData';
import CardApplicationLayout from '../components/CardApplicationLayout';
import { ChevronDown } from 'lucide-react';

function CardApplicationStep2() {
  const navigate = useNavigate();
  const { applicationData, updateApplicationData, nextStep, previousStep } = useCardApplication();
  const card = selectedCardData[applicationData.selectedCard];

  const handleContinue = () => {
    if (applicationData.firstName && applicationData.lastName && applicationData.zipCode && applicationData.email && applicationData.emailConfirm) {
      nextStep();
      navigate('/apply-card/step3');
    }
  };

  const handleBack = () => {
    previousStep();
    navigate('/apply-card');
  };

  return (
    <CardApplicationLayout
      currentStep={2}
      totalSteps={4}
      onBack={handleBack}
      cardTitle={card?.title}
    >
      <div className="mb-6">
        <p className="text-blue-900 text-sm">
          Please read our <span className="font-semibold">Terms & Conditions</span> before proceeding.
        </p>
      </div>

      <h1 className="text-2xl font-bold text-gray-900 mb-2">Your Information</h1>
      <p className="text-gray-600 text-sm mb-6">All fields are required unless stated otherwise.</p>

      <form className="space-y-6 mb-8">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">First Name</label>
            <input
              type="text"
              value={applicationData.firstName}
              onChange={(e) => updateApplicationData({ firstName: e.target.value })}
              placeholder="First Name"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">M.I. <span className="text-blue-600">Optional</span></label>
            <input
              type="text"
              value={applicationData.middleInitial}
              onChange={(e) => updateApplicationData({ middleInitial: e.target.value })}
              placeholder="M.I."
              maxLength="1"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
            <input
              type="text"
              value={applicationData.lastName}
              onChange={(e) => updateApplicationData({ lastName: e.target.value })}
              placeholder="Last Name"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Suffix <span className="text-blue-600">Optional</span>
            </label>
            <select
              value={applicationData.suffix}
              onChange={(e) => updateApplicationData({ suffix: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 appearance-none bg-white cursor-pointer"
            >
              <option value="">Select Suffix</option>
              <option value="Jr">Jr</option>
              <option value="Sr">Sr</option>
              <option value="II">II</option>
              <option value="III">III</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Street Address</label>
          <input
            type="text"
            value={applicationData.streetAddress}
            onChange={(e) => updateApplicationData({ streetAddress: e.target.value })}
            placeholder="Street Address"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              Apt # <span className="text-blue-600">Optional</span>
            </label>
            <input
              type="text"
              value={applicationData.apartment}
              onChange={(e) => updateApplicationData({ apartment: e.target.value })}
              placeholder="Apt #"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Zip Code</label>
            <input
              type="text"
              value={applicationData.zipCode}
              onChange={(e) => updateApplicationData({ zipCode: e.target.value })}
              placeholder="Zip Code"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">City & State</label>
            <input
              type="text"
              value={applicationData.city}
              onChange={(e) => updateApplicationData({ city: e.target.value })}
              placeholder="City & State"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Housing</label>
          <select
            value={applicationData.housing}
            onChange={(e) => updateApplicationData({ housing: e.target.value })}
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 appearance-none bg-white cursor-pointer"
          >
            <option value="">Select Housing Status</option>
            <option value="own">Own</option>
            <option value="rent">Rent</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Primary Phone</label>
          <input
            type="tel"
            value={applicationData.primaryPhone}
            onChange={(e) => updateApplicationData({ primaryPhone: e.target.value })}
            placeholder="(555) 123-4567"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
          <div className="flex items-center space-x-4 mt-3">
            {['home', 'cell', 'business'].map(type => (
              <label key={type} className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="radio"
                  name="primaryPhoneType"
                  value={type}
                  checked={applicationData.primaryPhoneType === type}
                  onChange={(e) => updateApplicationData({ primaryPhoneType: e.target.value })}
                  className="w-4 h-4"
                />
                <span className="text-gray-700 capitalize text-sm">{type}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">
            Alternate Phone <span className="text-blue-600">Optional</span>
          </label>
          <input
            type="tel"
            value={applicationData.alternatePhone}
            onChange={(e) => updateApplicationData({ alternatePhone: e.target.value })}
            placeholder="(555) 123-4567"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
          {applicationData.alternatePhone && (
            <div className="flex items-center space-x-4 mt-3">
              {['home', 'cell', 'business'].map(type => (
                <label key={type} className="flex items-center space-x-2 cursor-pointer">
                  <input
                    type="radio"
                    name="alternatePhoneType"
                    value={type}
                    checked={applicationData.alternatePhoneType === type}
                    onChange={(e) => updateApplicationData({ alternatePhoneType: e.target.value })}
                    className="w-4 h-4"
                  />
                  <span className="text-gray-700 capitalize text-sm">{type}</span>
                </label>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
          <input
            type="email"
            value={applicationData.email}
            onChange={(e) => updateApplicationData({ email: e.target.value })}
            placeholder="Email Address"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Confirm Email Address</label>
          <input
            type="email"
            value={applicationData.emailConfirm}
            onChange={(e) => updateApplicationData({ emailConfirm: e.target.value })}
            placeholder="Confirm Email Address"
            className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">
              SSN/ITIN <button className="text-blue-600 text-sm">Clear</button>
            </label>
            <input
              type="text"
              value={applicationData.ssn2}
              onChange={(e) => updateApplicationData({ ssn2: e.target.value })}
              placeholder="SSN/ITIN"
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-semibold mb-2">Date of Birth</label>
            <input
              type="date"
              value={applicationData.dateOfBirth}
              onChange={(e) => updateApplicationData({ dateOfBirth: e.target.value })}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-700 font-semibold mb-2">Annual Net Income</label>
          <div className="relative">
            <span className="absolute left-4 top-3 text-gray-600 text-lg">$</span>
            <input
              type="number"
              value={applicationData.annualIncome}
              onChange={(e) => updateApplicationData({ annualIncome: e.target.value })}
              placeholder="0"
              className="w-full pl-8 pr-16 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
            />
            <span className="absolute right-4 top-3 text-gray-600">.00</span>
          </div>
        </div>
      </form>

      <button
        onClick={handleContinue}
        disabled={!applicationData.firstName || !applicationData.lastName || !applicationData.zipCode || !applicationData.email || !applicationData.emailConfirm}
        className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-300 text-gray-900 font-bold py-3 rounded-lg transition"
      >
        CONTINUE
      </button>
    </CardApplicationLayout>
  );
}

export default CardApplicationStep2;
