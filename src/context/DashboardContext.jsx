import { createContext, useContext, useState, useCallback } from 'react';
import { generateDashboardData } from '../api/gemini';

const DashboardContext = createContext(null);

export function DashboardProvider({ children }) {
  const [messages, setMessages] = useState([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I'm your DSI AI analytics assistant. Ask me anything about your business — sales performance, revenue trends, customer insights, and more.",
      timestamp: new Date(),
    },
  ]);
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingStage, setLoadingStage] = useState('');
  const [error, setError] = useState(null);
  const [currentReportId, setCurrentReportId] = useState(null);

  const sendMessage = useCallback(async (userQuery) => {
    setError(null);
    const userMsg = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: userQuery,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMsg]);
    setIsLoading(true);
    setLoadingStage('analyzing');

    // Live countdown callback — updates loadingStage each second during backoff
    const onRetryWait = (secondsLeft, attempt, maxAttempts) => {
      setLoadingStage(`retrying:${secondsLeft}:${attempt}:${maxAttempts}`);
    };

    try {
      // Stage 1: Analyzing
      await delay(800);
      setLoadingStage('generating');

      // Call Gemini (auto-retries on 429 with live countdown)
      const data = await generateDashboardData(userQuery, { onRetryWait });

      setLoadingStage('rendering');
      await delay(600);

      setDashboardData(data);

      const assistantMsg = {
        id: `ai-${Date.now()}`,
        role: 'assistant',
        content: data.analytics_summary || 'Dashboard generated successfully. Click "View Dashboard" to explore your insights.',
        queryUnderstanding: data.query_understanding,
        timestamp: new Date(),
        hasDashboard: true,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      let errorMsg;
      if (err.message === 'GEMINI_API_KEY_MISSING') {
        errorMsg = 'Please add your Gemini API key to the .env file (VITE_GEMINI_API_KEY). Restart the dev server after updating.';
      } else {
        errorMsg = `Error: ${err.message}`;
      }

      setError(errorMsg);
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'error',
          content: errorMsg,
          timestamp: new Date(),
        },
      ]);
    } finally {
      setIsLoading(false);
      setLoadingStage('');
    }
  }, []);

  const generateReport = useCallback(() => {
    if (!dashboardData) return null;
    
    const reportId = `report-${Date.now()}`;
    const reportData = {
      id: reportId,
      title: dashboardData.report_title,
      insights: dashboardData.insights,
      recommendations: dashboardData.recommendations,
      analytics_summary: dashboardData.analytics_summary,
      kpis: dashboardData.kpis,
      charts: dashboardData.charts,
      data_table: dashboardData.data_table,
      createdAt: new Date().toISOString(),
    };

    // Store in localStorage for shareable link simulation
    localStorage.setItem(`dsi-report-${reportId}`, JSON.stringify(reportData));
    setCurrentReportId(reportId);
    return reportId;
  }, [dashboardData]);

  const getReport = useCallback((reportId) => {
    const raw = localStorage.getItem(`dsi-report-${reportId}`);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }, []);

  return (
    <DashboardContext.Provider
      value={{
        messages,
        dashboardData,
        isLoading,
        loadingStage,
        error,
        currentReportId,
        sendMessage,
        generateReport,
        getReport,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
}

export function useDashboard() {
  const ctx = useContext(DashboardContext);
  if (!ctx) throw new Error('useDashboard must be used within DashboardProvider');
  return ctx;
}

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
