import { useState, useCallback } from 'react';

/**
 * Custom hook that centralises the form state shared by every
 * authentication / registration view (LoginPage, LoginRegistre, login, login_registre).
 *
 * @returns auth form state + helpers
 */
export default function useAuthForm() {
  const [view, setView] = useState('login');
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showHelp, setShowHelp] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Professional-account wizard
  const [proStep, setProStep] = useState(1);
  const [proEmail, setProEmail] = useState('');
  const [proPassword, setProPassword] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');

  const switchView = useCallback((newView) => {
    setView(newView);
    setStep(1);
    setProStep(1);
    setError('');
    setSuccessMsg('');
    setShowHelp(false);
    window.scrollTo(0, 0);
  }, []);

  return {
    view, setView,
    step, setStep,
    email, setEmail,
    password, setPassword,
    name, setName,
    showHelp, setShowHelp,
    error, setError,
    successMsg, setSuccessMsg,
    proStep, setProStep,
    proEmail, setProEmail,
    proPassword, setProPassword,
    companyName, setCompanyName,
    selectedPlan, setSelectedPlan,
    switchView,
  };
}
