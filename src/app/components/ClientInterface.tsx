import { useState, useEffect } from 'react';
import Phase1Demande from './client/Phase1Demande';
import Phase2Qualification from './client/Phase2Qualification';
import Phase3Proposition from './client/Phase3Proposition';
import Phase4Validation from './client/Phase4Validation';
import Phase5Souscription from './client/Phase5Souscription';
import OfflineBanner from './OfflineBanner';

export interface SubscriptionData {
  id?: string;
  product?: string;
  identity?: {
    firstName: string;
    lastName: string;
    nni: string;
    dateOfBirth: string;
    phone: string;
    email: string;
    address: string;
  };
  beneficiaries?: Array<{
    name: string;
    relationship: string;
    percentage: number;
  }>;
  proposal?: {
    capital: number;
    duration: number;
    frequency: string;
    premium: number;
  };
  status?: string;
  savedAt?: string;
  isOffline?: boolean;
}

export default function ClientInterface() {
  const [phase, setPhase] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [subscriptionData, setSubscriptionData] = useState<SubscriptionData>({});
  const [isOnline, setIsOnline] = useState(true);
  const [dataSaved, setDataSaved] = useState(false);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    setIsOnline(navigator.onLine);

    const savedData = localStorage.getItem('yako_subscription');
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setSubscriptionData(parsed);
      if (parsed.phase) setPhase(parsed.phase);
    }

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    const dataToSave = { ...subscriptionData, phase };
    localStorage.setItem('yako_subscription', JSON.stringify(dataToSave));
    setDataSaved(true);
    const timer = setTimeout(() => setDataSaved(false), 2000);
    return () => clearTimeout(timer);
  }, [subscriptionData, phase]);

  const updateData = (data: Partial<SubscriptionData>) => {
    setSubscriptionData((prev) => ({ ...prev, ...data }));
  };

  const goToPhase = (newPhase: 1 | 2 | 3 | 4 | 5) => {
    setPhase(newPhase);
  };

  return (
    <div className="min-h-screen bg-[#FDF8F2]">
      <OfflineBanner isOnline={isOnline} dataSaved={dataSaved} />

      {phase === 1 && (
        <Phase1Demande
          data={subscriptionData}
          onNext={(data) => {
            updateData(data);
            goToPhase(2);
          }}
        />
      )}

      {phase === 2 && (
        <Phase2Qualification
          data={subscriptionData}
          onNext={(data) => {
            updateData(data);
            goToPhase(3);
          }}
          onBack={() => goToPhase(1)}
        />
      )}

      {phase === 3 && (
        <Phase3Proposition
          data={subscriptionData}
          onNext={(data) => {
            updateData(data);
            goToPhase(4);
          }}
          onBack={() => goToPhase(2)}
        />
      )}

      {phase === 4 && (
        <Phase4Validation
          data={subscriptionData}
          onNext={(data) => {
            updateData(data);
            goToPhase(5);
          }}
          onBack={() => goToPhase(3)}
          onModify={(phaseNum) => goToPhase(phaseNum as 1 | 2 | 3 | 4 | 5)}
        />
      )}

      {phase === 5 && (
        <Phase5Souscription
          data={subscriptionData}
          onComplete={(data) => {
            updateData(data);
            localStorage.removeItem('yako_subscription');
          }}
          onBack={() => goToPhase(4)}
        />
      )}
    </div>
  );
}
