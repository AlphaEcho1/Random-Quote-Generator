import React, { useState, useEffect } from "react";
import styled, { keyframes } from "styled-components";

const fadeIn = keyframes`
  from { opacity: 0; transform: translateY(20px);}
  to { opacity: 1; transform: translateY(0);}
`;

const QuoteContainer = styled.div<{ animate: boolean }>`
  width: 100%;
  min-height: 120px;
  text-align: center;
  margin-bottom: 2rem;
  animation: ${({ animate }) => (animate ? fadeIn : "none")} 0.55s cubic-bezier(.55,0,.1,1);
`;

const QuoteText = styled.p`
  font-size: 1.35rem;
  font-weight: 600;
  line-height: 1.5;
  margin: 0 0 1rem 0;
  letter-spacing: -0.01em;
`;

const Author = styled.p`
  font-size: 1.05rem;
  color: ${({ theme }) => theme.color}c2;
  margin: 0;
  font-style: italic;
`;

const NewQuoteButton = styled.button`
  padding: 0.7rem 2.2rem;
  font-size: 1.07rem;
  font-weight: 500;
  border: none;
  border-radius: 2rem;
  background: ${({ theme }) => theme.buttonBg};
  color: ${({ theme }) => theme.buttonColor};
  cursor: pointer;
  box-shadow: 0 3px 20px rgba(0,0,0,0.03);
  transition: background 0.18s, transform 0.13s;
  margin: 0 auto;

  &:hover, &:focus {
    background: ${({ theme }) => theme.buttonHover};
    outline: 2px solid ${({ theme }) => theme.buttonHover};
    outline-offset: 2px;
    transform: translateY(-2px) scale(1.02);
  }
`;

type Props = {
  quote: { content: string; author: string } | null;
  error: string | null;
  onNewQuote: () => void;
  loading: boolean;
};

const QuoteBox: React.FC<Props> = ({ quote, error, onNewQuote, loading }) => {
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    if (quote) {
      setAnimate(false);
      const timeout = setTimeout(() => setAnimate(true), 40);
      return () => clearTimeout(timeout);
    }
  }, [quote]);

  return (
    <>
      <QuoteContainer animate={animate} aria-live="polite">
        {error ? (
          <QuoteText role="alert" style={{ color: "#ff3c3c" }}>{error}</QuoteText>
        ) : quote ? (
          <>
            <QuoteText>&ldquo;{quote.content}&rdquo;</QuoteText>
            <Author>&mdash; {quote.author}</Author>
          </>
        ) : null}
      </QuoteContainer>
      <NewQuoteButton
        onClick={onNewQuote}
        disabled={loading}
        aria-label="Get a new random quote"
        tabIndex={0}
      >
        New Quote
      </NewQuoteButton>
    </>
  );
};

export default QuoteBox;
