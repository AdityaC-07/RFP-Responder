import React, { useState } from 'react';
import { G } from '../styles/theme';
import { SAMPLE_QUESTIONS, Question } from '../data/questions';
import { HARDCODED_ANSWERS, Answers } from '../data/answers';
import { Tag } from '../components/Tag';
import { ProgressBar } from '../components/ProgressBar';
import { Spinner } from '../components/Spinner';

interface QuestionsScreenProps {
  onNext: (answers: Answers) => void;
}

type Filter = 'all' | 'matched' | 'partial' | 'gap';

export const QuestionsScreen: React.FC<QuestionsScreenProps> = ({ onNext }) => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [answers, setAnswers] = useState<Answers>({});
  const [loading, setLoading] = useState<Record<number, boolean>>({});
  const [filter, setFilter] = useState<Filter>('all');
  const [draftingAll, setDraftingAll] = useState(false);

  const filteredQuestions = SAMPLE_QUESTIONS.filter((q) => {
    if (filter === 'all') return true;
    return q.status === filter;
  });

  const draftedCount = Object.keys(answers).length;
  const totalCount = SAMPLE_QUESTIONS.length;

  const handleDraftAnswer = (id: number) => {
    if (loading[id] || answers[id]) return;
    setLoading({ ...loading, [id]: true });
    setTimeout(() => {
      setAnswers({ ...answers, [id]: HARDCODED_ANSWERS[id] });
      setLoading({ ...loading, [id]: false });
      setSelectedId(id);
    }, 1200);
  };

  const handleDraftAll = async () => {
    setDraftingAll(true);
    const unanswered = SAMPLE_QUESTIONS.filter((q) => !answers[q.id]);
    for (const q of unanswered) {
      await new Promise((resolve) => setTimeout(resolve, 800));
      setAnswers((prev) => ({ ...prev, [q.id]: HARDCODED_ANSWERS[q.id] }));
    }
    setDraftingAll(false);
  };

  const selectedQuestion = selectedId ? SAMPLE_QUESTIONS.find((q) => q.id === selectedId) : null;

  const getConfidenceColor = (confidence: number): string => {
    if (confidence >= 80) return G.green;
    if (confidence >= 60) return G.gold;
    return G.red;
  };

  return (
    <div style={{ display: 'flex', height: '100vh', overflow: 'hidden' }}>
      {/* Left Sidebar */}
      <div
        style={{
          width: 340,
          backgroundColor: G.panel,
          borderRight: `1px solid ${G.border}`,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        <div style={{ padding: 20 }}>
          <div
            style={{
              color: G.accent,
              fontFamily: G.fontMono,
              fontSize: 10,
              letterSpacing: 2,
              marginBottom: 8,
            }}
          >
            ◈ STEP 2 OF 3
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
            Question Extraction
          </h2>
          <div
            style={{
              color: G.muted,
              fontSize: 12,
              marginBottom: 16,
            }}
          >
            IT Infrastructure RFP-2025-IT-0047
          </div>

          <div style={{ marginBottom: 16 }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginBottom: 8,
                fontSize: 11,
                color: G.muted,
              }}
            >
              <span>Answers drafted</span>
              <span style={{ color: G.accent, fontFamily: G.fontMono }}>
                {draftedCount}/{totalCount}
              </span>
            </div>
            <ProgressBar value={(draftedCount / totalCount) * 100} />
          </div>

          <div
            style={{
              display: 'flex',
              gap: 6,
              marginBottom: 12,
              flexWrap: 'wrap',
            }}
          >
            {(['all', 'matched', 'partial', 'gap'] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: '4px 10px',
                  backgroundColor: filter === f ? G.accent : 'transparent',
                  border: `1px solid ${filter === f ? G.accent : G.border}`,
                  borderRadius: 4,
                  color: filter === f ? G.bg : G.text,
                  fontFamily: G.fontMono,
                  fontSize: 10,
                  textTransform: 'uppercase',
                  letterSpacing: 1,
                  cursor: 'pointer',
                  transition: 'all 0.15s',
                }}
              >
                {f}
              </button>
            ))}
          </div>

          <button
            onClick={handleDraftAll}
            disabled={draftingAll || draftedCount === totalCount}
            style={{
              width: '100%',
              padding: '10px',
              backgroundColor: G.accentDim,
              border: `1px solid ${G.accent}55`,
              borderRadius: 8,
              color: G.accent,
              fontFamily: G.fontMono,
              fontSize: 11,
              letterSpacing: 1,
              cursor: draftingAll || draftedCount === totalCount ? 'not-allowed' : 'pointer',
              opacity: draftingAll || draftedCount === totalCount ? 0.5 : 1,
              marginBottom: 16,
            }}
          >
            {draftingAll ? '⚡ DRAFTING...' : '⚡ DRAFT ALL WITH AI'}
          </button>
        </div>

        {/* Question List */}
        <div
          style={{
            flex: 1,
            overflowY: 'auto',
            padding: '0 20px 20px',
          }}
        >
          {filteredQuestions.map((q) => (
            <div
              key={q.id}
              onClick={() => setSelectedId(q.id)}
              style={{
                backgroundColor: selectedId === q.id ? G.accentDim : G.card,
                border: `1px solid ${selectedId === q.id ? `${G.accent}66` : G.border}`,
                borderRadius: 10,
                padding: 14,
                marginBottom: 10,
                cursor: 'pointer',
                transition: 'all 0.15s',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 8,
                }}
              >
                <span
                  style={{
                    color: G.muted,
                    fontFamily: G.fontMono,
                    fontSize: 10,
                  }}
                >
                  §{q.section}
                </span>
                <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  <Tag color={q.status === 'matched' ? 'green' : q.status === 'partial' ? 'gold' : 'red'}>
                    {q.status.toUpperCase()}
                  </Tag>
                  {answers[q.id] && (
                    <Tag color="cyan">DRAFTED</Tag>
                  )}
                </div>
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 500,
                  color: G.text,
                  marginBottom: 10,
                }}
              >
                {q.title}
              </div>
              <div style={{ marginBottom: 8 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 10,
                    color: G.muted,
                    marginBottom: 4,
                  }}
                >
                  <span>Knowledge match</span>
                  <span
                    style={{
                      color: getConfidenceColor(q.confidence),
                      fontFamily: G.fontMono,
                    }}
                  >
                    {q.confidence}%
                  </span>
                </div>
                <ProgressBar value={q.confidence} color={getConfidenceColor(q.confidence)} />
              </div>
              {selectedId === q.id && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    if (answers[q.id]) {
                      setAnswers((prev) => {
                        const next = { ...prev };
                        delete next[q.id];
                        return next;
                      });
                      handleDraftAnswer(q.id);
                    } else {
                      handleDraftAnswer(q.id);
                    }
                  }}
                  disabled={loading[q.id]}
                  style={{
                    width: '100%',
                    padding: '8px',
                    backgroundColor: G.accent,
                    color: G.bg,
                    border: 'none',
                    borderRadius: 6,
                    fontFamily: G.fontMono,
                    fontSize: 11,
                    fontWeight: 600,
                    cursor: loading[q.id] ? 'not-allowed' : 'pointer',
                    marginTop: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 8,
                  }}
                >
                  {loading[q.id] ? (
                    <>
                      <Spinner /> DRAFTING...
                    </>
                  ) : answers[q.id] ? (
                    '↺ REDRAFT'
                  ) : (
                    '⚡ DRAFT ANSWER'
                  )}
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Main Panel */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {selectedQuestion ? (
          <div
            style={{
              flex: 1,
              overflowY: 'auto',
              padding: 32,
            }}
          >
            <div
              style={{
                color: G.accent,
                fontFamily: G.fontMono,
                fontSize: 10,
                letterSpacing: 2,
                marginBottom: 8,
              }}
            >
              SECTION {selectedQuestion.section}
            </div>
            <h2
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: G.text,
                marginBottom: 12,
              }}
            >
              {selectedQuestion.title}
            </h2>
            <div style={{ marginBottom: 20 }}>
              <Tag
                color={
                  selectedQuestion.status === 'matched'
                    ? 'green'
                    : selectedQuestion.status === 'partial'
                    ? 'gold'
                    : 'red'
                }
              >
                {selectedQuestion.status.toUpperCase()}
              </Tag>
            </div>

            <div
              style={{
                backgroundColor: G.card,
                border: `1px solid ${G.border}`,
                borderRadius: 12,
                padding: 20,
                marginBottom: 24,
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
                ◈ RFP QUESTION
              </div>
              <div
                style={{
                  color: G.text,
                  fontSize: 14,
                  lineHeight: 1.7,
                }}
              >
                "{selectedQuestion.q}"
              </div>
            </div>

            {loading[selectedQuestion.id] ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: 60,
                }}
              >
                <Spinner />
                <div
                  style={{
                    color: G.muted,
                    fontFamily: G.fontMono,
                    fontSize: 12,
                    marginTop: 16,
                  }}
                >
                  AI is drafting your answer...
                </div>
              </div>
            ) : answers[selectedQuestion.id] ? (
              <div
                style={{
                  backgroundColor: G.card,
                  border: `1px solid ${G.accent}44`,
                  borderRadius: 12,
                  padding: 24,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 16,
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
                    ◈ AI DRAFTED ANSWER
                  </div>
                  <Tag color="cyan">READY FOR REVIEW</Tag>
                </div>
                <textarea
                  value={answers[selectedQuestion.id]}
                  onChange={(e) =>
                    setAnswers({ ...answers, [selectedQuestion.id]: e.target.value })
                  }
                  style={{
                    width: '100%',
                    backgroundColor: 'transparent',
                    border: 'none',
                    color: G.text,
                    fontSize: 14,
                    lineHeight: 1.8,
                    resize: 'vertical' as const,
                    minHeight: 240,
                    fontFamily: G.fontSans,
                    outline: 'none',
                  }}
                />
                <div
                  style={{
                    color: G.muted,
                    fontSize: 11,
                    marginTop: 12,
                  }}
                >
                  ✏ Click to edit · Changes are saved automatically
                </div>
              </div>
            ) : null}
          </div>
        ) : (
          <div
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              padding: 40,
            }}
          >
            <div style={{ fontSize: 64, marginBottom: 16 }}>🎯</div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 600,
                color: G.text,
                marginBottom: 8,
              }}
            >
              Select a question to draft an answer
            </div>
            <div
              style={{
                color: G.muted,
                fontSize: 14,
                textAlign: 'center',
                maxWidth: 400,
              }}
            >
              Click on any question from the sidebar, or use "Draft All" to generate answers for all questions at once.
            </div>
          </div>
        )}

        {/* Footer Bar */}
        <div
          style={{
            borderTop: `1px solid ${G.border}`,
            backgroundColor: G.panel,
            padding: '16px 32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div style={{ color: G.text, fontSize: 14 }}>
            <span style={{ color: G.accent, fontFamily: G.fontMono, fontWeight: 700 }}>
              {draftedCount}
            </span>{' '}
            of{' '}
            <span style={{ color: G.accent, fontFamily: G.fontMono, fontWeight: 700 }}>
              {totalCount}
            </span>{' '}
            questions answered
          </div>
          <button
            onClick={() => onNext(answers)}
            disabled={draftedCount === 0}
            style={{
              padding: '12px 24px',
              backgroundColor: draftedCount > 0 ? G.accent : G.border,
              color: draftedCount > 0 ? G.bg : G.muted,
              fontFamily: G.fontMono,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 2,
              border: 'none',
              borderRadius: 8,
              cursor: draftedCount > 0 ? 'pointer' : 'not-allowed',
              transition: 'all 0.2s',
            }}
          >
            GENERATE PROPOSAL →
          </button>
        </div>
      </div>
    </div>
  );
};

