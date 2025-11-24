import React, { useState } from 'react';
import { AlertCircle } from 'lucide-react';

// Main App Component
export default function MacroShift() {
  const [currentPage, setCurrentPage] = useState('landing');
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const pages = {
    landing: <LandingPage onNavigate={setCurrentPage} />,
    login: <AuthPage type="login" onNavigate={setCurrentPage} onAuth={() => setIsLoggedIn(true)} />,
    signup: <AuthPage type="signup" onNavigate={setCurrentPage} onAuth={() => setIsLoggedIn(true)} />,
    dashboard: <Dashboard onNavigate={setCurrentPage} />,
    email: <EmailPreferences onNavigate={setCurrentPage} />
  };

  return (
    <div style={{ 
      fontFamily: "'Crimson Pro', 'Georgia', serif",
      backgroundColor: '#000000',
      color: '#ffffff',
      minHeight: '100vh'
    }}>
      <link href="https://fonts.googleapis.com/css2?family=Crimson+Pro:wght@300;400;600;700&family=Space+Mono:wght@400;700&display=swap" rel="stylesheet" />
      {pages[currentPage]}
    </div>
  );
}

// Landing Page Component
function LandingPage({ onNavigate }) {
  const [hoveredEvent, setHoveredEvent] = useState(null);

  const worldEvents = [
    {
      id: 1,
      title: "Federal Reserve Signals Rate Cuts",
      category: "MONETARY POLICY",
      date: "2024",
      impact: "Bond yields falling, equities rallying",
      image: "linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 100%)",
      marketMove: "+2.4%"
    },
    {
      id: 2,
      title: "Oil Supply Disruption in Middle East",
      category: "GEOPOLITICS",
      date: "2024",
      impact: "Energy stocks surge, transportation under pressure",
      image: "linear-gradient(135deg, #2d1a1a 0%, #3d2424 100%)",
      marketMove: "+15.7%"
    },
    {
      id: 3,
      title: "Inflation Drops Below Target",
      category: "ECONOMIC DATA",
      date: "2024",
      impact: "Tech stocks lead rally, credit spreads tighten",
      image: "linear-gradient(135deg, #1a2d1a 0%, #243d24 100%)",
      marketMove: "+3.8%"
    },
    {
      id: 4,
      title: "Housing Market Softening",
      category: "REAL ESTATE",
      date: "2024",
      impact: "REITs under pressure, mortgage rates declining",
      image: "linear-gradient(135deg, #1a1a2d 0%, #24243d 100%)",
      marketMove: "-4.2%"
    }
  ];

  return (
    <div style={{ backgroundColor: '#000000', minHeight: '100vh' }}>
      {/* Navigation */}
      <nav style={{
        padding: '2rem 4rem',
        borderBottom: '1px solid #333333',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        position: 'sticky',
        top: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.95)',
        backdropFilter: 'blur(10px)',
        zIndex: 1000
      }}>
        <div style={{
          fontFamily: "'Space Mono', monospace",
          fontSize: '1.5rem',
          fontWeight: 700,
          letterSpacing: '-0.02em'
        }}>
          MACROSHIFT
        </div>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button
            onClick={() => onNavigate('login')}
            style={{
              padding: '0.75rem 2rem',
              backgroundColor: 'transparent',
              color: '#ffffff',
              border: '1px solid #ffffff',
              cursor: 'pointer',
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.875rem',
              letterSpacing: '0.05em',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = '#ffffff';
              e.target.style.color = '#000000';
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = 'transparent';
              e.target.style.color = '#ffffff';
            }}
          >
            LOG IN
          </button>
          <button
            onClick={() => onNavigate('signup')}
            style={{
              padding: '0.75rem 2rem',
              backgroundColor: '#ffffff',
              color: '#000000',
              border: 'none',
              cursor: 'pointer',
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.875rem',
              fontWeight: 700,
              letterSpacing: '0.05em',
              transition: 'all 0.2s ease'
            }}
            onMouseEnter={(e) => {
              e.target.style.transform = 'translateY(-2px)';
              e.target.style.boxShadow = '0 4px 12px rgba(255, 255, 255, 0.3)';
            }}
            onMouseLeave={(e) => {
              e.target.style.transform = 'translateY(0)';
              e.target.style.boxShadow = 'none';
            }}
          >
            START FREE TRIAL
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div style={{
        padding: '8rem 4rem 6rem',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <div style={{
          borderLeft: '4px solid #ffffff',
          paddingLeft: '2rem',
          marginBottom: '3rem'
        }}>
          <h1 style={{
            fontSize: '4.5rem',
            fontWeight: 700,
            lineHeight: 1.1,
            marginBottom: '1.5rem',
            letterSpacing: '-0.03em'
          }}>
            Understand how<br />world events<br />move markets
          </h1>
          <p style={{
            fontSize: '1.5rem',
            color: '#cccccc',
            fontWeight: 300,
            maxWidth: '700px',
            lineHeight: 1.6
          }}>
            Real-time analysis from reliable sources. Clear explanations of complex market movements. No jargon. No confusion.
          </p>
        </div>

        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '1rem',
          padding: '1rem 2rem',
          backgroundColor: '#1a1a1a',
          border: '1px solid #333333'
        }}>
          <span style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '2rem',
            fontWeight: 700
          }}>
            $19.99
          </span>
          <span style={{
            fontSize: '1.125rem',
            color: '#999999',
            fontFamily: "'Space Mono', monospace"
          }}>
            /month
          </span>
        </div>
      </div>

      {/* Featured Events Grid */}
      <div style={{
        padding: '4rem',
        backgroundColor: '#0a0a0a',
        borderTop: '1px solid #333333'
      }}>
        <div style={{
          maxWidth: '1400px',
          margin: '0 auto'
        }}>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '3rem'
          }}>
            <h2 style={{
              fontSize: '2.5rem',
              fontWeight: 600,
              fontFamily: "'Space Mono', monospace",
              letterSpacing: '-0.02em'
            }}>
              RECENT EVENTS
            </h2>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.875rem',
              color: '#666666',
              letterSpacing: '0.1em'
            }}>
              LIVE UPDATES
            </div>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {worldEvents.map((event) => (
              <div
                key={event.id}
                onMouseEnter={() => setHoveredEvent(event.id)}
                onMouseLeave={() => setHoveredEvent(null)}
                style={{
                  border: '1px solid #333333',
                  padding: '2rem',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  backgroundColor: hoveredEvent === event.id ? '#1a1a1a' : 'transparent',
                  transform: hoveredEvent === event.id ? 'translateY(-4px)' : 'translateY(0)'
                }}
              >
                <div style={{
                  height: '200px',
                  background: event.image,
                  marginBottom: '1.5rem',
                  border: '1px solid #333333'
                }}></div>

                <div style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.75rem',
                  color: '#999999',
                  letterSpacing: '0.15em',
                  marginBottom: '0.75rem'
                }}>
                  {event.category} • {event.date}
                </div>

                <h3 style={{
                  fontSize: '1.5rem',
                  fontWeight: 600,
                  marginBottom: '1rem',
                  lineHeight: 1.3
                }}>
                  {event.title}
                </h3>

                <p style={{
                  color: '#cccccc',
                  fontSize: '1rem',
                  lineHeight: 1.6,
                  marginBottom: '1.5rem'
                }}>
                  {event.impact}
                </p>

                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: '1rem',
                  borderTop: '1px solid #333333'
                }}>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '0.875rem',
                    color: '#666666'
                  }}>
                    MARKET IMPACT
                  </span>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: event.marketMove.startsWith('+') ? '#4ade80' : '#ef4444'
                  }}>
                    {event.marketMove}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div style={{
        padding: '6rem 4rem',
        maxWidth: '1400px',
        margin: '0 auto'
      }}>
        <h2 style={{
          fontSize: '3rem',
          fontWeight: 600,
          marginBottom: '4rem',
          textAlign: 'center'
        }}>
          Why MacroShift is Different
        </h2>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '3rem'
        }}>
          {[
            {
              title: "Simple & Direct",
              desc: "No financial jargon. Clear explanations anyone can understand."
            },
            {
              title: "Reliable Sources",
              desc: "Every insight backed by verified data from trusted institutions."
            },
            {
              title: "Real-Time Updates",
              desc: "Stay informed with daily email notifications on key events."
            },
            {
              title: "AI-Powered Analysis",
              desc: "Ask about any event and get instant market impact analysis."
            }
          ].map((feature, idx) => (
            <div
              key={idx}
              style={{
                padding: '2rem',
                border: '1px solid #333333',
                backgroundColor: '#0a0a0a'
              }}
            >
              <h3 style={{
                fontSize: '1.75rem',
                fontWeight: 600,
                marginBottom: '1rem',
                fontFamily: "'Space Mono', monospace"
              }}>
                {feature.title}
              </h3>
              <p style={{
                color: '#cccccc',
                fontSize: '1.125rem',
                lineHeight: 1.6
              }}>
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <div style={{
        padding: '6rem 4rem',
        backgroundColor: '#ffffff',
        color: '#000000',
        textAlign: 'center'
      }}>
        <h2 style={{
          fontSize: '3.5rem',
          fontWeight: 700,
          marginBottom: '2rem',
          letterSpacing: '-0.02em'
        }}>
          Start Understanding Markets Today
        </h2>
        <p style={{
          fontSize: '1.5rem',
          color: '#666666',
          marginBottom: '3rem',
          maxWidth: '800px',
          margin: '0 auto 3rem'
        }}>
          Join thousands learning how world events impact their financial future
        </p>
        <button
          onClick={() => onNavigate('signup')}
          style={{
            padding: '1.25rem 3rem',
            backgroundColor: '#000000',
            color: '#ffffff',
            border: 'none',
            fontSize: '1.125rem',
            fontWeight: 700,
            cursor: 'pointer',
            fontFamily: "'Space Mono', monospace",
            letterSpacing: '0.05em',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'scale(1.05)';
            e.target.style.boxShadow = '0 8px 24px rgba(0, 0, 0, 0.3)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'scale(1)';
            e.target.style.boxShadow = 'none';
          }}
        >
          START YOUR FREE TRIAL
        </button>
      </div>
    </div>
  );
}

// Auth Page Component
function AuthPage({ type, onNavigate, onAuth }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAuth();
    onNavigate('dashboard');
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem'
    }}>
      <div style={{
        maxWidth: '500px',
        width: '100%'
      }}>
        <div
          onClick={() => onNavigate('landing')}
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '1.5rem',
            fontWeight: 700,
            marginBottom: '3rem',
            cursor: 'pointer',
            textAlign: 'center'
          }}
        >
          ← MACROSHIFT
        </div>

        <div style={{
          border: '1px solid #333333',
          padding: '3rem',
          backgroundColor: '#0a0a0a'
        }}>
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 600,
            marginBottom: '0.5rem'
          }}>
            {type === 'login' ? 'Welcome Back' : 'Start Your Journey'}
          </h1>
          <p style={{
            color: '#999999',
            marginBottom: '2rem',
            fontSize: '1.125rem'
          }}>
            {type === 'login' 
              ? 'Log in to access market insights' 
              : 'Get 7 days free, then $19.99/month'}
          </p>

          <form onSubmit={handleSubmit}>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.875rem',
                letterSpacing: '0.05em'
              }}>
                EMAIL
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '1rem',
                  backgroundColor: '#000000',
                  border: '1px solid #333333',
                  color: '#ffffff',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.875rem',
                letterSpacing: '0.05em'
              }}>
                PASSWORD
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                style={{
                  width: '100%',
                  padding: '1rem',
                  backgroundColor: '#000000',
                  border: '1px solid #333333',
                  color: '#ffffff',
                  fontSize: '1rem',
                  fontFamily: 'inherit'
                }}
              />
            </div>

            <button
              type="submit"
              style={{
                width: '100%',
                padding: '1.25rem',
                backgroundColor: '#ffffff',
                color: '#000000',
                border: 'none',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: 'pointer',
                fontFamily: "'Space Mono', monospace",
                letterSpacing: '0.05em',
                marginBottom: '1rem',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#e0e0e0';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#ffffff';
              }}
            >
              {type === 'login' ? 'LOG IN' : 'START FREE TRIAL'}
            </button>

            <div style={{
              textAlign: 'center',
              color: '#999999',
              fontSize: '0.875rem'
            }}>
              {type === 'login' ? (
                <>
                  Don't have an account?{' '}
                  <span
                    onClick={() => onNavigate('signup')}
                    style={{ color: '#ffffff', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Sign up
                  </span>
                </>
              ) : (
                <>
                  Already have an account?{' '}
                  <span
                    onClick={() => onNavigate('login')}
                    style={{ color: '#ffffff', cursor: 'pointer', textDecoration: 'underline' }}
                  >
                    Log in
                  </span>
                </>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

// Dashboard Component
function Dashboard({ onNavigate }) {
  const [query, setQuery] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleQuery = (e) => {
    e.preventDefault();
    setLoading(true);
    
    // Simulate AI response
    setTimeout(() => {
      setAnalysis({
        event: query,
        summary: "Based on historical patterns and current market conditions, this event typically triggers the following market movements:",
        impacts: [
          {
            market: "Equities",
            direction: "Mixed",
            detail: "Tech and growth stocks may face pressure, while defensive sectors could strengthen"
          },
          {
            market: "Bonds",
            direction: "Rally",
            detail: "Treasury yields likely to fall as investors seek safety"
          },
          {
            market: "Commodities",
            direction: "Volatile",
            detail: "Energy prices may spike initially, metals show varied response"
          },
          {
            market: "Currency",
            direction: "USD Strengthens",
            detail: "Safe-haven demand typically supports the dollar"
          }
        ],
        timeline: "Immediate reaction within 24-48 hours, with sustained effects over 2-4 weeks",
        household: "Higher energy costs possible, mortgage rates may stabilize or decline if bond yields fall"
      });
      setLoading(false);
    }, 1500);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#000000' }}>
      {/* Navigation */}
      <nav style={{
        padding: '2rem 4rem',
        borderBottom: '1px solid #333333',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.95)'
      }}>
        <div
          onClick={() => onNavigate('landing')}
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '1.5rem',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          MACROSHIFT
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <span
            onClick={() => onNavigate('dashboard')}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.875rem',
              cursor: 'pointer',
              borderBottom: '2px solid #ffffff',
              paddingBottom: '0.25rem'
            }}
          >
            ANALYSIS
          </span>
          <span
            onClick={() => onNavigate('email')}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.875rem',
              cursor: 'pointer',
              color: '#999999'
            }}
          >
            EMAIL SETTINGS
          </span>
        </div>
      </nav>

      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '4rem 2rem'
      }}>
        {/* Header */}
        <div style={{ marginBottom: '4rem' }}>
          <h1 style={{
            fontSize: '3.5rem',
            fontWeight: 700,
            marginBottom: '1rem',
            letterSpacing: '-0.02em'
          }}>
            AI Event Analysis
          </h1>
          <p style={{
            fontSize: '1.25rem',
            color: '#999999',
            maxWidth: '700px'
          }}>
            Ask about any global event and understand its potential market impact
          </p>
        </div>

        {/* Disclaimer */}
        <div style={{
          padding: '1.5rem',
          backgroundColor: '#1a1a1a',
          border: '1px solid #333333',
          marginBottom: '3rem',
          display: 'flex',
          gap: '1rem'
        }}>
          <AlertCircle size={24} style={{ flexShrink: 0, marginTop: '0.25rem' }} />
          <div>
            <div style={{
              fontFamily: "'Space Mono', monospace",
              fontWeight: 700,
              marginBottom: '0.5rem'
            }}>
              IMPORTANT DISCLAIMER
            </div>
            <p style={{
              color: '#cccccc',
              fontSize: '0.875rem',
              lineHeight: 1.6
            }}>
              This analysis is for educational purposes only and does not constitute financial advice. 
              MacroShift provides information to help you understand market dynamics, but all investment 
              decisions are your own. Past performance does not guarantee future results. Always conduct 
              your own research or consult with a licensed financial advisor before making investment decisions.
            </p>
          </div>
        </div>

        {/* Query Form */}
        <form onSubmit={handleQuery} style={{ marginBottom: '3rem' }}>
          <div style={{
            border: '2px solid #ffffff',
            padding: '2rem',
            backgroundColor: '#0a0a0a'
          }}>
            <label style={{
              display: 'block',
              marginBottom: '1rem',
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.875rem',
              letterSpacing: '0.1em'
            }}>
              ENTER AN EVENT OR ASK A QUESTION
            </label>
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g., What happens if the Fed raises interest rates?"
              required
              style={{
                width: '100%',
                padding: '1.25rem',
                backgroundColor: '#000000',
                border: '1px solid #333333',
                color: '#ffffff',
                fontSize: '1.125rem',
                fontFamily: 'inherit',
                marginBottom: '1.5rem'
              }}
            />
            <button
              type="submit"
              disabled={loading}
              style={{
                padding: '1.25rem 3rem',
                backgroundColor: '#ffffff',
                color: '#000000',
                border: 'none',
                fontSize: '1rem',
                fontWeight: 700,
                cursor: loading ? 'not-allowed' : 'pointer',
                fontFamily: "'Space Mono', monospace",
                letterSpacing: '0.05em',
                opacity: loading ? 0.5 : 1,
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                if (!loading) e.target.style.backgroundColor = '#e0e0e0';
              }}
              onMouseLeave={(e) => {
                if (!loading) e.target.style.backgroundColor = '#ffffff';
              }}
            >
              {loading ? 'ANALYZING...' : 'ANALYZE EVENT'}
            </button>
          </div>
        </form>

        {/* Analysis Results */}
        {analysis && (
          <div style={{
            border: '1px solid #333333',
            backgroundColor: '#0a0a0a'
          }}>
            <div style={{
              padding: '2rem',
              borderBottom: '1px solid #333333'
            }}>
              <div style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.75rem',
                color: '#999999',
                letterSpacing: '0.1em',
                marginBottom: '1rem'
              }}>
                ANALYSIS RESULTS
              </div>
              <h2 style={{
                fontSize: '2rem',
                fontWeight: 600,
                marginBottom: '1rem'
              }}>
                {analysis.event}
              </h2>
              <p style={{
                color: '#cccccc',
                fontSize: '1.125rem',
                lineHeight: 1.6
              }}>
                {analysis.summary}
              </p>
            </div>

            <div style={{ padding: '2rem' }}>
              <h3 style={{
                fontFamily: "'Space Mono', monospace",
                fontSize: '1rem',
                marginBottom: '2rem',
                letterSpacing: '0.1em'
              }}>
                MARKET IMPACTS
              </h3>

              <div style={{
                display: 'grid',
                gap: '1.5rem'
              }}>
                {analysis.impacts.map((impact, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '1.5rem',
                      border: '1px solid #333333',
                      backgroundColor: '#000000'
                    }}
                  >
                    <div style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: '0.75rem'
                    }}>
                      <span style={{
                        fontFamily: "'Space Mono', monospace",
                        fontWeight: 700
                      }}>
                        {impact.market}
                      </span>
                      <span style={{
                        fontFamily: "'Space Mono', monospace",
                        color: impact.direction === 'Rally' ? '#4ade80' : 
                               impact.direction.includes('Strengthen') ? '#4ade80' :
                               impact.direction === 'Volatile' ? '#fbbf24' : '#999999'
                      }}>
                        {impact.direction}
                      </span>
                    </div>
                    <p style={{
                      color: '#cccccc',
                      fontSize: '0.9375rem',
                      lineHeight: 1.6
                    }}>
                      {impact.detail}
                    </p>
                  </div>
                ))}
              </div>

              <div style={{
                marginTop: '2rem',
                padding: '1.5rem',
                backgroundColor: '#1a1a1a',
                border: '1px solid #333333'
              }}>
                <h4 style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.875rem',
                  marginBottom: '0.75rem',
                  letterSpacing: '0.1em'
                }}>
                  TIMELINE
                </h4>
                <p style={{ color: '#cccccc', marginBottom: '1.5rem' }}>
                  {analysis.timeline}
                </p>

                <h4 style={{
                  fontFamily: "'Space Mono', monospace",
                  fontSize: '0.875rem',
                  marginBottom: '0.75rem',
                  letterSpacing: '0.1em'
                }}>
                  HOUSEHOLD IMPACT
                </h4>
                <p style={{ color: '#cccccc' }}>
                  {analysis.household}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// Email Preferences Component
function EmailPreferences({ onNavigate }) {
  const [emailSettings, setEmailSettings] = useState({
    dailyDigest: true,
    breakingNews: true,
    weeklyReport: false,
    sectorSpecific: ['technology', 'energy']
  });

  const handleToggle = (key) => {
    setEmailSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleSectorToggle = (sector) => {
    setEmailSettings(prev => ({
      ...prev,
      sectorSpecific: prev.sectorSpecific.includes(sector)
        ? prev.sectorSpecific.filter(s => s !== sector)
        : [...prev.sectorSpecific, sector]
    }));
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#000000' }}>
      {/* Navigation */}
      <nav style={{
        padding: '2rem 4rem',
        borderBottom: '1px solid #333333',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 0, 0, 0.95)'
      }}>
        <div
          onClick={() => onNavigate('landing')}
          style={{
            fontFamily: "'Space Mono', monospace",
            fontSize: '1.5rem',
            fontWeight: 700,
            cursor: 'pointer'
          }}
        >
          MACROSHIFT
        </div>
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <span
            onClick={() => onNavigate('dashboard')}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.875rem',
              cursor: 'pointer',
              color: '#999999'
            }}
          >
            ANALYSIS
          </span>
          <span
            onClick={() => onNavigate('email')}
            style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '0.875rem',
              cursor: 'pointer',
              borderBottom: '2px solid #ffffff',
              paddingBottom: '0.25rem'
            }}
          >
            EMAIL SETTINGS
          </span>
        </div>
      </nav>

      <div style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '4rem 2rem'
      }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: 700,
          marginBottom: '1rem',
          letterSpacing: '-0.02em'
        }}>
          Email Notifications
        </h1>
        <p style={{
          fontSize: '1.25rem',
          color: '#999999',
          marginBottom: '4rem'
        }}>
          Stay informed about market-moving events
        </p>

        {/* Email Settings */}
        <div style={{
          border: '1px solid #333333',
          backgroundColor: '#0a0a0a'
        }}>
          <div style={{
            padding: '2rem',
            borderBottom: '1px solid #333333'
          }}>
            <h2 style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '1rem',
              marginBottom: '1.5rem',
              letterSpacing: '0.1em'
            }}>
              NOTIFICATION FREQUENCY
            </h2>

            {[
              {
                key: 'dailyDigest',
                title: 'Daily Digest',
                desc: 'Morning briefing of key events and market movements'
              },
              {
                key: 'breakingNews',
                title: 'Breaking News Alerts',
                desc: 'Immediate notifications for major market-moving events'
              },
              {
                key: 'weeklyReport',
                title: 'Weekly Summary',
                desc: 'Sunday evening recap of the week\'s most important developments'
              }
            ].map((item) => (
              <div
                key={item.key}
                style={{
                  padding: '1.5rem',
                  border: '1px solid #333333',
                  backgroundColor: emailSettings[item.key] ? '#1a1a1a' : '#000000',
                  marginBottom: '1rem',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease'
                }}
                onClick={() => handleToggle(item.key)}
              >
                <div style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: '0.5rem'
                }}>
                  <span style={{
                    fontFamily: "'Space Mono', monospace",
                    fontWeight: 700
                  }}>
                    {item.title}
                  </span>
                  <div style={{
                    width: '50px',
                    height: '26px',
                    backgroundColor: emailSettings[item.key] ? '#ffffff' : '#333333',
                    border: '2px solid #ffffff',
                    position: 'relative',
                    transition: 'all 0.2s ease'
                  }}>
                    <div style={{
                      position: 'absolute',
                      top: '2px',
                      left: emailSettings[item.key] ? '26px' : '2px',
                      width: '18px',
                      height: '18px',
                      backgroundColor: emailSettings[item.key] ? '#000000' : '#ffffff',
                      transition: 'all 0.2s ease'
                    }}></div>
                  </div>
                </div>
                <p style={{
                  color: '#999999',
                  fontSize: '0.875rem'
                }}>
                  {item.desc}
                </p>
              </div>
            ))}
          </div>

          <div style={{ padding: '2rem' }}>
            <h2 style={{
              fontFamily: "'Space Mono', monospace",
              fontSize: '1rem',
              marginBottom: '1.5rem',
              letterSpacing: '0.1em'
            }}>
              SECTOR FOCUS
            </h2>

            <p style={{
              color: '#999999',
              marginBottom: '1.5rem',
              fontSize: '0.875rem'
            }}>
              Get alerts for specific market sectors
            </p>

            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
              gap: '1rem'
            }}>
              {[
                'Technology',
                'Energy',
                'Financials',
                'Healthcare',
                'Real Estate',
                'Commodities',
                'Manufacturing',
                'Consumer'
              ].map((sector) => {
                const isActive = emailSettings.sectorSpecific.includes(sector.toLowerCase());
                return (
                  <div
                    key={sector}
                    onClick={() => handleSectorToggle(sector.toLowerCase())}
                    style={{
                      padding: '1rem',
                      border: '1px solid #333333',
                      backgroundColor: isActive ? '#ffffff' : '#000000',
                      color: isActive ? '#000000' : '#ffffff',
                      textAlign: 'center',
                      cursor: 'pointer',
                      fontFamily: "'Space Mono', monospace",
                      fontSize: '0.875rem',
                      fontWeight: isActive ? 700 : 400,
                      transition: 'all 0.2s ease'
                    }}
                  >
                    {sector}
                  </div>
                );
              })}
            </div>
          </div>

          <div style={{
            padding: '2rem',
            borderTop: '1px solid #333333',
            display: 'flex',
            justifyContent: 'flex-end'
          }}>
            <button
              style={{
                padding: '1rem 2rem',
                backgroundColor: '#ffffff',
                color: '#000000',
                border: 'none',
                fontFamily: "'Space Mono', monospace",
                fontSize: '0.875rem',
                fontWeight: 700,
                cursor: 'pointer',
                letterSpacing: '0.05em',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = '#e0e0e0';
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = '#ffffff';
              }}
            >
              SAVE PREFERENCES
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
