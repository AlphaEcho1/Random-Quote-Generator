import React, { useState, useEffect, useCallback } from "react";
import styled, { ThemeProvider, createGlobalStyle } from "styled-components";
import QuoteBox from "./components/QuoteBox";
import ThemeToggle from "./components/ThemeToggle";
import Loader from "./components/Loader";

const lightTheme = {
  background: "#f8fafc",
  color: "#1a202c",
  boxBg: "#fff",
  buttonBg: "#2563eb",
  buttonColor: "#fff",
  buttonHover: "#1d4ed8",
};

const darkTheme = {
  background: "#18181b",
  color: "#f4f4f5",
  boxBg: "#27272a",
  buttonBg: "#f59e42",
  buttonColor: "#18181b",
  buttonHover: "#ea580c",
};

const GlobalStyle = createGlobalStyle<{theme: any}>`
  body {
    background: ${({ theme }) => theme.background};
    color: ${({ theme }) => theme.color};
    font-family: 'Inter', system-ui, sans-serif;
    transition: background 0.25s, color 0.25s;
    min-height: 100vh;
    margin: 0;
  }
`;

const Container = styled.main`
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`;

const CenterBox = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 95vw;
  max-width: 430px;
  padding: 2rem 1.5rem;
  border-radius: 1.5rem;
  background: ${({ theme }) => theme.boxBg};
  box-shadow: 0 2px 32px rgba(0,0,0,0.09);
  transition: background 0.25s;
  margin: 1rem;
`;

type Quote = {
  content: string;
  author: string;
};

const LOCAL_STORAGE_KEY = "quote_theme";

const getPersistedTheme = () => {
  if (typeof window === "undefined") return "light";
  return localStorage.getItem(LOCAL_STORAGE_KEY) || "light";
};

const App: React.FC = () => {
  const [quote, setQuote] = useState<Quote | null>(null);
  const [loading, setLoading] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(getPersistedTheme() as "light" | "dark");
  const [error, setError] = useState<string | null>(null);

  // Persist theme
  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, theme);
  }, [theme]);

  // Fetch quote
  const fetchQuote = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("https://api.quotable.io/random");
      if (!res.ok) throw new Error("Failed to fetch quote.");
      const data = await res.json();
      setQuote({ content: data.content, author: data.author });
    } catch (err: any) {
      setError("Could not load quote. Please try again.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchQuote();
  }, [fetchQuote]);

  // Keyboard shortcut: ctrl/cmd+J for new quote, ctrl/cmd+T for theme toggle
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "j") {
        fetchQuote();
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "t") {
        setTheme((prev) => (prev === "light" ? "dark" : "light"));
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [fetchQuote]);

  return (
    <ThemeProvider theme={theme === "light" ? lightTheme : darkTheme}>
      <GlobalStyle />
      <Container>
        <CenterBox aria-label="Random Quote Generator" tabIndex={0}>
          <ThemeToggle theme={theme} setTheme={setTheme} />
          {loading ? (
            <Loader />
          ) : (
            <QuoteBox
              quote={quote}
              error={error}
              onNewQuote={fetchQuote}
              loading={loading}
            />
          )}
        </CenterBox>
      </Container>
    </ThemeProvider>
  );
};

export default App;
