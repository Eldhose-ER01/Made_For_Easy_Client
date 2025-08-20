import React, { useState } from 'react';
import type { UserType, FormData } from '../Types/Registration';
import DoctorForm from '../Forms/DoctorForm/DoctorForm';
import SuccessPage from '../SuccessPage';

import {
  Container,
  FormContainer,
} from '../Shared/StyledComponents';
import HeaderTop from '../Header/HeaderTop';
import Subheader from '../Header/Subheader';
import {
  FormWrappers,
  Containers,
  Option,
  RadioInput,
  Label,
  ConfirmButton,
} from './Register.styles';
import LaboratoryForm from '../Forms/LaboratoryForm/LaboratoryForm';

const Registration: React.FC = () => {
  const [selectedUserType, setSelectedUserType] = useState<UserType | null>(null);
  const [isConfirmed, setIsConfirmed] = useState(false); // ✅ new state
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<FormData | null>(null);

  const handleSelectUserType = (type: UserType) => {
    setSelectedUserType(type);
    setIsConfirmed(false); // reset confirm if user changes selection
  };

  const handleFormSubmit = (data: FormData) => {
    setSubmittedData(data);
    setIsSubmitted(true);
    console.log('Registration submitted:', data);
  };

  const handleBackToSelection = () => {
    setSelectedUserType(null);
    setIsConfirmed(false);
    setIsSubmitted(false);
    setSubmittedData(null);
  };

  const handleRegisterAnother = () => {
    setIsSubmitted(false);
    setSubmittedData(null);
    setSelectedUserType(null);
    setIsConfirmed(false);
  };

  const renderForm = () => {
    if (!selectedUserType) return null;

    switch (selectedUserType) {
      case 'doctor':
        return (
          <DoctorForm
            onSubmit={handleFormSubmit}
            onBack={handleBackToSelection}
          />
          
        );
         case 'laboratory':
        return (
          <LaboratoryForm
            onSubmit={handleFormSubmit}
            onBack={handleBackToSelection}
          />
        );
      default:
        return (
          <div style={{ padding: '2rem', width: '100%', textAlign: 'center', color: 'white' }}>
            <h2>Form Coming Soon</h2>
            <p>The {selectedUserType} registration form is under development.</p>
            <button
              onClick={handleBackToSelection}
              style={{
                background: 'rgba(255, 255, 255, 0.075)',
                color: 'white',
                padding: '0.75rem 2rem',
                borderRadius: '0.75rem',
                border: '1px solid rgba(255, 255, 255, 0.3)',
                cursor: 'pointer',
                marginTop: '1rem'
              }}
            >
              Back to Selection
            </button>
          </div>
        );
    }
  };

  // If form is submitted, show success page
  if (isSubmitted && submittedData && selectedUserType) {
    return (
      <Container style={{ backgroundColor: '#000' }}>
        <SuccessPage
          firstName={submittedData.firstName}
          userType={selectedUserType}
          onRegisterAnother={handleRegisterAnother}
        />
      </Container>
    );
  }

  // If confirmed and a user type is selected, show the form
  if (isConfirmed && selectedUserType) {
    return (
      <Container style={{ backgroundColor: '#000' }}>
        <FormContainer>
          {renderForm()}
        </FormContainer>
      </Container>
    );
  }

  // Show the selection interface
  return (
    <>
      <HeaderTop />
      <Subheader />
      <Containers>
        <FormWrappers>
          {[
            "individual",
            "doctor", 
            "clinic",
            "laboratory",
            "hospital",
            "radiology"
          ].map((option) => (
            <Option key={option} onClick={() => handleSelectUserType(option as UserType)}>
              <Label>
                {option}
                <RadioInput
                  type="radio"
                  name="registerType"
                  value={option}
                  checked={selectedUserType === option}
                  onChange={() => handleSelectUserType(option as UserType)}
                />
              </Label>
            </Option>
          ))}
          <ConfirmButton
            onClick={() => selectedUserType && setIsConfirmed(true)} // ✅ only confirm on button click
            disabled={!selectedUserType} // disable until a type is picked
          >
            Confirm
          </ConfirmButton>
        </FormWrappers>
      </Containers>
    </>
  );
};

export default Registration;
