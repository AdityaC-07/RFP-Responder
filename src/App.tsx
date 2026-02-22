import React, { useState } from 'react';
import { G } from './styles/theme';
import { UploadScreen } from './screens/UploadScreen';
import { QuestionsScreen } from './screens/QuestionsScreen';
import { ProposalScreen } from './screens/ProposalScreen';
import { Answers } from './data/answers';

type Screen = 'upload' | 'questions' | 'proposal';

function App() {
  const [screen, setScreen] = useState<Screen>('upload');
  const [answers, setAnswers] = useState<Answers>({});

  const handleUploadNext = (_file: File | null, _useSample: boolean) => {
    setScreen('questions');
  };

  const handleQuestionsNext = (newAnswers: Answers) => {
    setAnswers(newAnswers);
    setScreen('proposal');
  };

  const handleProposalBack = () => {
    setScreen('questions');
  };

  const getStepNumber = (): number => {
    if (screen === 'upload') return 1;
    if (screen === 'questions') return 2;
    return 3;
  };

  return (
    <div style={{ width: '100%', minHeight: '100vh', backgroundColor: G.bg }}>
      {/* Navbar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: 64,
          backgroundColor: G.panel,
          borderBottom: `1px solid ${G.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 32px',
          zIndex: 1000,
        }}
      >
        {/* Logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <div
            style={{
              color: G.accent,
              fontFamily: G.fontMono,
              fontSize: 18,
              fontWeight: 700,
            }}
          >
            ◈ RFP Responder
          </div>
          <span
            style={{
              backgroundColor: G.accentDim,
              border: `1px solid ${G.accent}55`,
              color: G.accent,
              fontFamily: G.fontMono,
              fontSize: 9,
              padding: '2px 6px',
              borderRadius: 4,
              letterSpacing: 1,
            }}
          >
            BETA
          </span>
        </div>

        {/* Step Indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          {[
            { num: 1, label: 'UPLOAD' },
            { num: 2, label: 'QUESTIONS' },
            { num: 3, label: 'PROPOSAL' },
          ].map((step) => {
            const isActive = getStepNumber() === step.num;
            const isPast = getStepNumber() > step.num;
            return (
              <div
                key={step.num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    borderRadius: '50%',
                    backgroundColor: isActive || isPast ? G.accent : G.border,
                    color: isActive || isPast ? G.bg : G.muted,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontFamily: G.fontMono,
                    fontSize: 12,
                    fontWeight: 700,
                    border: isActive ? `2px solid ${G.accent}` : 'none',
                  }}
                >
                  {step.num}
                </div>
                <span
                  style={{
                    color: isActive || isPast ? G.text : G.muted,
                    fontFamily: G.fontMono,
                    fontSize: 10,
                    letterSpacing: 1,
                  }}
                >
                  {step.label}
                </span>
                {step.num < 3 && (
                  <div
                    style={{
                      width: 24,
                      height: 1,
                      backgroundColor: isPast ? G.accent : G.border,
                      margin: '0 4px',
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>

        {/* Version Tag */}
        <div
          style={{
            color: G.muted,
            fontFamily: G.fontMono,
            fontSize: 10,
            letterSpacing: 1,
          }}
        >
          AI Proposal Platform v1.0
        </div>
      </div>

      {/* Main Content */}
      <div style={{ paddingTop: 64 }}>
        {screen === 'upload' && <UploadScreen onNext={handleUploadNext} />}
        {screen === 'questions' && <QuestionsScreen onNext={handleQuestionsNext} />}
        {screen === 'proposal' && (
          <ProposalScreen answers={answers} onBack={handleProposalBack} />
        )}
      </div>
    </div>
  );
}

export default App;
