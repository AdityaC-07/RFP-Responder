import React, { useState } from 'react';
import { G } from '../styles/theme';
import { SAMPLE_QUESTIONS } from '../data/questions';
import { HARDCODED_EXEC_SUMMARY, Answers } from '../data/answers';
import { ProgressBar } from '../components/ProgressBar';
import { Spinner } from '../components/Spinner';
import { Tag } from '../components/Tag';

interface ProposalScreenProps {
  answers: Answers;
  onBack: () => void;
}

export const ProposalScreen: React.FC<ProposalScreenProps> = ({ answers, onBack }) => {
  const [executive, setExecutive] = useState<string | null>(null);
  const [generating, setGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const draftedCount = Object.keys(answers).length;
  const totalCount = SAMPLE_QUESTIONS.length;
  const completeness = (draftedCount / totalCount) * 100;

  const handleGenerateExec = () => {
    setGenerating(true);
    setTimeout(() => {
      setExecutive(HARDCODED_EXEC_SUMMARY);
      setGenerating(false);
    }, 2000);
  };

  const handleCopyToClipboard = () => {
    const sections = SAMPLE_QUESTIONS.map((q) => {
      const answer = answers[q.id] || '[INCOMPLETE]';
      return `Section ${q.section}: ${q.title}\n\n${answer}\n\n`;
    }).join('\n---\n\n');
    const fullText = executive
      ? `EXECUTIVE SUMMARY\n\n${executive}\n\n---\n\n${sections}`
      : sections;
    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const today = new Date().toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Left Sidebar */}
      <div
        style={{
          width: 280,
          backgroundColor: G.panel,
          borderRight: `1px solid ${G.border}`,
          display: 'flex',
          flexDirection: 'column',
          padding: 20,
        }}
      >
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              color: G.accent,
              fontFamily: G.fontMono,
              fontSize: 10,
              letterSpacing: 2,
              marginBottom: 8,
            }}
          >
            ◈ STEP 3 OF 3
          </div>
          <h2
            style={{
              fontFamily: G.fontMono,
              fontSize: 16,
              fontWeight: 700,
              color: G.text,
              marginBottom: 4,
            }}
          >
            Final Proposal
          </h2>
          <div
            style={{
              color: G.muted,
              fontSize: 12,
            }}
          >
            Ready for review & submission
          </div>
        </div>

        {/* Completeness Card */}
        <div
          style={{
            backgroundColor: G.card,
            border: `1px solid ${G.border}`,
            borderRadius: 10,
            padding: 16,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 8,
            }}
          >
            <span style={{ color: G.text, fontSize: 12, fontWeight: 600 }}>Completeness</span>
            <span
              style={{
                color: completeness === 100 ? G.green : G.gold,
                fontFamily: G.fontMono,
                fontSize: 14,
                fontWeight: 700,
              }}
            >
              {Math.round(completeness)}%
            </span>
          </div>
          <ProgressBar
            value={completeness}
            color={completeness === 100 ? G.green : G.gold}
          />
          <div
            style={{
              color: G.muted,
              fontSize: 11,
              marginTop: 8,
              fontFamily: G.fontMono,
            }}
          >
            {draftedCount}/{totalCount} sections complete
          </div>
        </div>

        {/* Metadata Card */}
        <div
          style={{
            backgroundColor: G.card,
            border: `1px solid ${G.border}`,
            borderRadius: 10,
            padding: 16,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              color: G.muted,
              fontFamily: G.fontMono,
              fontSize: 10,
              letterSpacing: 2,
              marginBottom: 12,
            }}
          >
            PROPOSAL METADATA
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
              <span style={{ color: G.muted }}>RFP Ref</span>
              <span style={{ color: G.text, fontFamily: G.fontMono }}>RFP-2025-IT-0047</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
              <span style={{ color: G.muted }}>Submitted by</span>
              <span style={{ color: G.text }}>TechSolutions India</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
              <span style={{ color: G.muted }}>Sections</span>
              <span style={{ color: G.text, fontFamily: G.fontMono }}>{totalCount} total</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11 }}>
              <span style={{ color: G.muted }}>Date</span>
              <span style={{ color: G.text }}>{today}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <button
          onClick={handleGenerateExec}
          disabled={generating || executive !== null}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: G.accentDim,
            border: `1px solid ${G.accent}55`,
            borderRadius: 8,
            color: G.accent,
            fontFamily: G.fontMono,
            fontSize: 11,
            letterSpacing: 1,
            cursor: generating || executive !== null ? 'not-allowed' : 'pointer',
            opacity: generating || executive !== null ? 0.5 : 1,
            marginBottom: 12,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          }}
        >
          {generating ? (
            <>
              <Spinner /> GENERATING...
            </>
          ) : executive ? (
            '✓ EXEC SUMMARY GENERATED'
          ) : (
            '✨ GENERATE EXEC SUMMARY'
          )}
        </button>

        <button
          onClick={handleCopyToClipboard}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: G.card,
            border: `1px solid ${G.border}`,
            borderRadius: 8,
            color: G.text,
            fontFamily: G.fontMono,
            fontSize: 11,
            letterSpacing: 1,
            cursor: 'pointer',
            marginBottom: 12,
            transition: 'all 0.2s',
          }}
        >
          {copied ? '✓ COPIED!' : '📋 COPY TO CLIPBOARD'}
        </button>

        <button
          onClick={onBack}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: 'transparent',
            border: `1px solid ${G.border}`,
            borderRadius: 8,
            color: G.text,
            fontFamily: G.fontMono,
            fontSize: 11,
            letterSpacing: 1,
            cursor: 'pointer',
            marginBottom: 20,
          }}
        >
          ← BACK TO QUESTIONS
        </button>

        {/* Testimonial Card */}
        <div
          style={{
            marginTop: 'auto',
            backgroundColor: G.card,
            border: `1px solid ${G.border}`,
            borderRadius: 10,
            padding: 16,
          }}
        >
          <div style={{ color: G.gold, fontSize: 14, marginBottom: 8 }}>⭐⭐⭐⭐⭐</div>
          <div
            style={{
              color: G.text,
              fontSize: 12,
              fontStyle: 'italic',
              lineHeight: 1.6,
              marginBottom: 8,
            }}
          >
            "Our win rate jumped from 30% to 48% in six months. It's like adding three proposal writers overnight."
          </div>
          <div
            style={{
              color: G.muted,
              fontSize: 10,
              fontFamily: G.fontMono,
            }}
          >
            — Vishal Mehta, VP Sales · TechSolutions India
          </div>
        </div>
      </div>

      {/* Main Panel */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          backgroundColor: '#f1f5f9',
        }}
      >
        <div
          style={{
            maxWidth: 760,
            margin: '0 auto',
            padding: '40px 48px 80px',
          }}
        >
          {/* Document Header Card */}
          <div
            style={{
              backgroundColor: G.bg,
              borderRadius: 12,
              padding: '32px 40px',
              color: G.text,
              marginBottom: 24,
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
              <div>
                <div style={{ fontSize: 40, marginBottom: 8 }}>⚙</div>
                <div
                  style={{
                    color: G.accent,
                    fontFamily: G.fontMono,
                    fontSize: 22,
                    fontWeight: 700,
                    marginBottom: 4,
                  }}
                >
                  TechSolutions India
                </div>
                <div style={{ color: G.muted, fontSize: 12 }}>
                  Cloud-First IT Transformation
                </div>
                <div style={{ color: G.muted, fontSize: 12 }}>
                  Bengaluru, Mumbai, Hyderabad
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div
                  style={{
                    color: G.muted,
                    fontFamily: G.fontMono,
                    fontSize: 10,
                    letterSpacing: 2,
                    marginBottom: 4,
                  }}
                >
                  PROPOSAL RESPONSE
                </div>
                <div
                  style={{
                    color: G.text,
                    fontSize: 14,
                    fontFamily: G.fontMono,
                    marginBottom: 4,
                  }}
                >
                  RFP-2025-IT-0047
                </div>
                <div style={{ color: G.muted, fontSize: 12 }}>{today}</div>
              </div>
            </div>
            <div
              style={{
                height: 1,
                backgroundColor: G.border,
                marginBottom: 20,
              }}
            />
            <div>
              <div
                style={{
                  color: G.muted,
                  fontFamily: G.fontMono,
                  fontSize: 10,
                  letterSpacing: 2,
                  marginBottom: 4,
                }}
              >
                SUBMITTED TO
              </div>
              <div
                style={{
                  color: G.text,
                  fontSize: 18,
                  fontWeight: 600,
                  marginBottom: 4,
                }}
              >
                MegaCorp Industries
              </div>
              <div style={{ color: G.muted, fontSize: 14 }}>
                Enterprise IT Infrastructure Modernization
              </div>
            </div>
          </div>

          {/* Executive Summary */}
          {executive && (
            <div
              style={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: 12,
                padding: 32,
                marginBottom: 24,
                animation: 'fadeUp 0.4s ease-out',
              }}
            >
              <div
                style={{
                  color: G.muted,
                  fontFamily: G.fontMono,
                  fontSize: 10,
                  letterSpacing: 2,
                  marginBottom: 16,
                }}
              >
                EXECUTIVE SUMMARY
              </div>
              <div
                style={{
                  color: '#334155',
                  fontSize: 14,
                  lineHeight: 1.8,
                  whiteSpace: 'pre-line',
                }}
              >
                {executive}
              </div>
            </div>
          )}

          {/* Section Cards */}
          {SAMPLE_QUESTIONS.map((q) => {
            const isDrafted = !!answers[q.id];
            return (
              <div
                key={q.id}
                style={{
                  backgroundColor: '#fff',
                  borderRadius: 12,
                  padding: 28,
                  marginBottom: 16,
                  border: isDrafted ? '1px solid #e2e8f0' : '2px dashed #fca5a5',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    marginBottom: 12,
                  }}
                >
                  <div
                    style={{
                      color: G.muted,
                      fontFamily: G.fontMono,
                      fontSize: 10,
                      letterSpacing: 2,
                    }}
                  >
                    SECTION {q.section}
                  </div>
                  {!isDrafted && <Tag color="red">INCOMPLETE</Tag>}
                </div>
                <h3
                  style={{
                    fontWeight: 700,
                    fontSize: 15,
                    color: '#0f172a',
                    marginBottom: 16,
                  }}
                >
                  {q.title}
                </h3>
                {isDrafted ? (
                  <div
                    style={{
                      color: '#334155',
                      fontSize: 13,
                      lineHeight: 1.8,
                      whiteSpace: 'pre-line',
                    }}
                  >
                    {answers[q.id]}
                  </div>
                ) : (
                  <div
                    style={{
                      color: G.muted,
                      fontSize: 13,
                      fontStyle: 'italic',
                    }}
                  >
                    [This section has not been drafted yet. Please return to the Questions screen to generate an answer.]
                  </div>
                )}
              </div>
            );
          })}

          {/* Footer */}
          <div
            style={{
              textAlign: 'center',
              color: G.muted,
              fontFamily: G.fontMono,
              fontSize: 10,
              marginTop: 40,
            }}
          >
            DRAFTED WITH RFP RESPONDER AI · CONFIDENTIAL
          </div>
        </div>
      </div>
    </div>
  );
};

