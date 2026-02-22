import React, { useState, useRef } from 'react';
import { G } from '../styles/theme';

interface UploadScreenProps {
  onNext: (file: File | null, useSample: boolean) => void;
}

export const UploadScreen: React.FC<UploadScreenProps> = ({ onNext }) => {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [useSample, setUseSample] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files[0];
    if (droppedFile && (droppedFile.type.includes('pdf') || droppedFile.name.endsWith('.doc') || droppedFile.name.endsWith('.docx') || droppedFile.name.endsWith('.txt'))) {
      setFile(droppedFile);
      setUseSample(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
      setFile(selectedFile);
      setUseSample(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        animation: 'fadeUp 0.4s ease-out',
      }}
    >
      {/* Left Panel - Marketing/Brand */}
      <div
        style={{
          width: '33%',
          minWidth: 400,
          backgroundColor: G.panel,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 48px',
          borderRight: `1px solid ${G.border}`,
        }}
      >
        <div>
          <div
            style={{
              color: G.accent,
              fontFamily: G.fontMono,
              fontSize: 10,
              letterSpacing: 3,
              marginBottom: 24,
            }}
          >
            ◈ PROPOSAL INTELLIGENCE PLATFORM
          </div>
          <h1
            style={{
              fontSize: 56,
              fontWeight: 300,
              lineHeight: 1.05,
              color: G.text,
              marginBottom: 16,
              fontFamily: G.fontSans,
            }}
          >
            RFP Responses<br />
            <span style={{ fontWeight: 400, color: G.accent }}>Made Predictable</span>
          </h1>
          <p
            style={{
              color: `${G.text}cc`,
              fontSize: 16,
              lineHeight: 1.6,
              marginTop: 24,
              marginBottom: 48,
              fontWeight: 300,
            }}
          >
            Parse complex RFPs, extract questions automatically, and draft winning proposals in minutes—not weeks.
          </p>

          <div
            style={{
              color: `${G.text}dd`,
              fontSize: 13,
              letterSpacing: 1.5,
              marginBottom: 20,
              fontFamily: G.fontMono,
            }}
          >
            Our offerings
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 12,
            }}
          >
            {[
              { label: 'Instant\nQuestion\nExtraction' },
              { label: 'Proposal\nKnowledge\nGraph' },
              { label: 'AI Drafting\nWorkbench' },
            ].map((item, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: idx === 0 ? `${G.accent}22` : `${G.card}88`,
                  border: `1px solid ${idx === 0 ? G.accent : G.border}`,
                  borderRadius: 16,
                  padding: 20,
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s',
                }}
                onMouseEnter={(e) => {
                  if (idx !== 0) {
                    e.currentTarget.style.backgroundColor = `${G.card}cc`;
                  }
                }}
                onMouseLeave={(e) => {
                  if (idx !== 0) {
                    e.currentTarget.style.backgroundColor = `${G.card}88`;
                  }
                }}
              >
                <div
                  style={{
                    color: idx === 0 ? G.accent : `${G.text}99`,
                    fontSize: 11,
                    fontFamily: G.fontMono,
                    whiteSpace: 'pre-line',
                    lineHeight: 1.4,
                  }}
                >
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 24,
            fontSize: 12,
            color: `${G.muted}99`,
            fontFamily: G.fontMono,
          }}
        >
          <a href="#" style={{ color: `${G.muted}99`, textDecoration: 'none' }}>Contact</a>
          <a href="#" style={{ color: `${G.muted}99`, textDecoration: 'none' }}>Security</a>
          <a href="#" style={{ color: `${G.muted}99`, textDecoration: 'none' }}>SLA</a>
          <a href="#" style={{ color: `${G.muted}99`, textDecoration: 'none' }}>Legal</a>
        </div>
      </div>

      {/* Right Panel - Upload Area */}
      <div
        style={{
          flex: 1,
          backgroundColor: '#ffffff',
          overflowY: 'auto',
          padding: '60px 80px',
        }}
      >
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {/* Hero Image with Overlays */}
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: 420,
              borderRadius: 32,
              overflow: 'hidden',
              marginBottom: 60,
              backgroundColor: '#f1f5f9',
              cursor: 'pointer',
            }}
          >
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2000"
              alt="Team collaborating on proposal"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: 24,
                left: 24,
                backgroundColor: `${G.accent}ee`,
                backdropFilter: 'blur(8px)',
                color: G.bg,
                padding: '12px 20px',
                borderRadius: 24,
                fontSize: 13,
                fontWeight: 600,
                fontFamily: G.fontMono,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              }}
            >
              RFP uploaded
            </div>
            <div
              style={{
                position: 'absolute',
                top: 24,
                right: 24,
                backgroundColor: `${G.accent}ee`,
                backdropFilter: 'blur(8px)',
                color: G.bg,
                padding: '12px 20px',
                borderRadius: 24,
                fontSize: 13,
                fontWeight: 600,
                fontFamily: G.fontMono,
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
              }}
            >
              48 questions detected
            </div>
            <div
              style={{
                position: 'absolute',
                bottom: 32,
                left: '50%',
                transform: 'translateX(-50%)',
                backgroundColor: `${G.accent}ee`,
                backdropFilter: 'blur(8px)',
                color: G.bg,
                padding: '14px 24px',
                borderRadius: 28,
                fontSize: 14,
                fontWeight: 600,
                fontFamily: G.fontMono,
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                boxShadow: '0 6px 24px rgba(0,0,0,0.3)',
              }}
            >
              36 answers drafted in 90 seconds
            </div>
          </div>

          {/* Stats Row */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: 20,
              marginBottom: 32,
            }}
          >
            {[
              { value: '2.4x', label: 'Faster proposal turnaround' },
              { value: '92%', label: 'Content reuse from past wins' },
              { value: '0', label: 'Missed mandatory questions' },
            ].map((stat, idx) => (
              <div
                key={idx}
                style={{
                  backgroundColor: '#f8fafc',
                  borderRadius: 20,
                  padding: 24,
                  textAlign: 'center',
                  border: '1px solid #e2e8f0',
                }}
              >
                <div
                  style={{
                    fontSize: 40,
                    fontWeight: 300,
                    color: '#0f172a',
                    marginBottom: 6,
                    fontFamily: G.fontMono,
                  }}
                >
                  {stat.value}
                </div>
                <div
                  style={{
                    fontSize: 13,
                    color: '#64748b',
                    fontWeight: 500,
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>

          {/* How it works strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
              gap: 16,
              padding: 20,
              borderRadius: 20,
              backgroundColor: '#0f172a',
              color: '#e2e8f0',
              marginBottom: 40,
            }}
          >
            {[
              {
                step: '1',
                title: 'Upload RFP',
                body: 'Drag in a PDF, DOCX, or TXT, or use the sample RFP we provide.',
              },
              {
                step: '2',
                title: 'Review Questions',
                body: 'We extract every question and draft answers you can edit and approve.',
              },
              {
                step: '3',
                title: 'Generate Proposal',
                body: 'Export a clean proposal document section-by-section with one click.',
              },
            ].map((item) => (
              <div key={item.step} style={{ display: 'flex', gap: 12 }}>
                <div
                  style={{
                    width: 26,
                    height: 26,
                    borderRadius: '999px',
                    backgroundColor: G.accent,
                    color: G.bg,
                    fontFamily: G.fontMono,
                    fontSize: 12,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                    marginTop: 2,
                  }}
                >
                  {item.step}
                </div>
                <div>
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      marginBottom: 4,
                    }}
                  >
                    {item.title}
                  </div>
                  <div
                    style={{
                      fontSize: 12,
                      color: '#cbd5f5',
                      lineHeight: 1.5,
                    }}
                  >
                    {item.body}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Upload Section */}
          <div style={{ marginBottom: 32 }}>
            <h2
              style={{
                fontSize: 36,
                fontWeight: 400,
                color: '#0f172a',
                marginBottom: 12,
                fontFamily: G.fontSans,
              }}
            >
              Upload Your RFP Document
            </h2>
            <p
              style={{
                fontSize: 15,
                color: '#64748b',
                marginBottom: 32,
                lineHeight: 1.6,
              }}
            >
              Drop your RFP file below or select a sample to get started. We support PDF, DOCX, and TXT formats.
            </p>

            {/* Drop Zone */}
            <div
              style={{
                width: '100%',
                border: `2px dashed ${isDragging ? G.accent : '#cbd5e1'}`,
                backgroundColor: isDragging ? `${G.accent}11` : '#f8fafc',
                borderRadius: 20,
                padding: 48,
                cursor: 'pointer',
                transition: 'all 0.2s',
                textAlign: 'center',
                marginBottom: 24,
              }}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              onClick={() => fileInputRef.current?.click()}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                onChange={handleFileSelect}
                style={{ display: 'none' }}
              />
              {file ? (
                <>
                  <div
                    style={{
                      color: G.accent,
                      fontFamily: G.fontMono,
                      fontSize: 16,
                      marginBottom: 8,
                      fontWeight: 600,
                    }}
                  >
                    {file.name}
                  </div>
                  <div style={{ color: '#64748b', fontSize: 13, marginBottom: 12 }}>
                    {formatFileSize(file.size)}
                  </div>
                  <div
                    style={{
                      color: G.accent,
                      fontSize: 12,
                      fontFamily: G.fontMono,
                      fontWeight: 600,
                    }}
                  >
                    Ready to process
                  </div>
                </>
              ) : (
                <>
                  <div
                    style={{
                      color: '#0f172a',
                      fontSize: 18,
                      marginBottom: 12,
                      fontWeight: 500,
                    }}
                  >
                    Drop your RFP document here
                  </div>
                  <div style={{ color: '#64748b', fontSize: 14 }}>
                    PDF, DOCX, or TXT · Max 20MB
                  </div>
                </>
              )}
            </div>

            {/* OR Divider */}
            <div
              style={{
                position: 'relative',
                margin: '32px 0',
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  height: 1,
                  backgroundColor: '#e2e8f0',
                  width: '100%',
                  maxWidth: 200,
                  margin: '0 auto',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  backgroundColor: '#ffffff',
                  padding: '0 16px',
                  color: '#64748b',
                  fontSize: 12,
                }}
              >
                or try with
              </div>
            </div>

            {/* Sample RFP Button */}
            <button
              onClick={() => {
                setUseSample(!useSample);
                setFile(null);
              }}
              style={{
                width: '100%',
                padding: '16px 24px',
                backgroundColor: useSample ? `${G.accent}22` : 'transparent',
                border: `1px solid ${useSample ? G.accent : '#cbd5e1'}`,
                borderRadius: 12,
                color: useSample ? G.accent : '#475569',
                fontFamily: G.fontMono,
                fontSize: 12,
                letterSpacing: 1,
                cursor: 'pointer',
                transition: 'all 0.2s',
                marginBottom: 32,
                fontWeight: 600,
              }}
            >
              {useSample ? 'SELECTED: ' : ''}SAMPLE RFP — IT Infrastructure Modernization
            </button>

            {/* CTA Button */}
            <button
              onClick={() => onNext(file, useSample)}
              disabled={!file && !useSample}
              style={{
                width: '100%',
                padding: '18px 32px',
                backgroundColor: file || useSample ? G.accent : '#cbd5e1',
                color: file || useSample ? G.bg : '#94a3b8',
                fontFamily: G.fontMono,
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 2,
                border: 'none',
                borderRadius: 12,
                cursor: file || useSample ? 'pointer' : 'not-allowed',
                transition: 'all 0.2s',
              }}
            >
              EXTRACT QUESTIONS →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
