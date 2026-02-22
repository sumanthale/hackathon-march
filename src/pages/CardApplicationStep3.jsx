import { useNavigate } from 'react-router-dom';
import { useCardApplication } from '../context/CardApplicationContext';
import { selectedCardData } from '../data/cardsData';
import CardApplicationLayout from '../components/CardApplicationLayout';
import { CheckCircle, Download } from 'lucide-react';

function CardApplicationStep3() {
  const navigate = useNavigate();
  const { applicationData, updateApplicationData, submitApplication, previousStep } = useCardApplication();
  const card = selectedCardData[applicationData.selectedCard];

  const handleAgreeAndSubmit = () => {
    if (applicationData.termsAccepted) {
      submitApplication();
      navigate('/apply-card/thankyou');
    }
  };

  const handleBack = () => {
    previousStep();
    navigate('/apply-card/step2');
  };

  return (
    <CardApplicationLayout
      currentStep={3}
      totalSteps={4}
      onBack={handleBack}
      cardTitle={card?.title}
    >
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Terms & Conditions</h1>
        <div className="flex items-center justify-between">
          <p className="text-gray-600 text-sm">Read and agree to the terms below to continue</p>
          <button className="flex items-center space-x-2 text-blue-600 hover:text-blue-800 font-semibold">
            <Download className="w-4 h-4" />
            <span>Download All (PDF)</span>
          </button>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6 mb-8 max-h-96 overflow-y-auto border-2 border-gray-200">
        <div className="space-y-4 text-sm text-gray-700">
          <p>
            <strong>Before applying, please scroll below the "Agree & Submit" button to view and read each of the following:</strong>
          </p>

          <ol className="list-decimal list-inside space-y-3 ml-4">
            <li>
              a box with the <strong>Credit Terms</strong> (including rate, fee and other cost information),
            </li>
            <li>
              the <strong>Consent to Electronic Communications</strong> (confirming my acceptance to receive communications electronically),
            </li>
            <li>
              the <strong>Privacy Policy</strong> (our privacy practices),
            </li>
            <li>
              the <strong>Application Disclosures</strong> (including the Consent for the Social Security Administration to disclose my SSN Verification to Synchrony Bank ("SYNCB") and SentiLink Verification Services Corp.),
            </li>
            <li>
              the <strong>Online Usage Agreement</strong>
            </li>
          </ol>

          <div className="mt-6 pt-6 border-t border-gray-300">
            <p className="font-semibold mb-4">Agreement Summary:</p>

            <div className="space-y-4">
              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={applicationData.termsAccepted}
                  onChange={(e) => updateApplicationData({ termsAccepted: e.target.checked })}
                  className="w-5 h-5 mt-1"
                />
                <span className="text-gray-700">
                  I have read and agree to all Terms and Conditions set forth below. Selecting "Agree & Submit" constitutes my electronic signature.
                </span>
              </label>

              <label className="flex items-start space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  defaultChecked={true}
                  className="w-5 h-5 mt-1"
                />
                <span className="text-gray-700">
                  This is an application for credit from Synchrony Bank ("SYNCB"), and, to the extent SYNCB is unable to approve my application, an application for financing or lease to own products from additional lenders or lease to own providers. I direct SYNCB to share my application with such other lenders or lease to own providers (or their respective service providers) in the event that SYNCB does not approve my application. Please scroll below the Application Disclosures for more information about this request.<span className="text-red-600">*</span>
                </span>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="flex items-center space-x-3 mb-6 p-4 bg-blue-50 rounded-lg">
        <CheckCircle className="w-6 h-6 text-blue-600 flex-shrink-0" />
        <label className="flex items-center space-x-2 cursor-pointer">
          <input
            type="checkbox"
            checked={applicationData.termsAccepted}
            onChange={(e) => updateApplicationData({ termsAccepted: e.target.checked })}
            className="w-5 h-5"
          />
          <span className="text-gray-900 font-semibold">
            I agree to all terms and conditions
          </span>
        </label>
      </div>

      <button
        onClick={handleAgreeAndSubmit}
        disabled={!applicationData.termsAccepted}
        className="w-full bg-yellow-500 hover:bg-yellow-600 disabled:bg-gray-300 text-gray-900 font-bold py-3 rounded-lg transition mb-4"
      >
        AGREE & SUBMIT
      </button>

      <p className="text-xs text-gray-600 text-center">
        By clicking Submit, you agree to all terms and conditions
      </p>
    </CardApplicationLayout>
  );
}

export default CardApplicationStep3;
