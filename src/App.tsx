import { useEffect, useState } from 'react';
import type {
  ActiveSession,
  AppView,
  DecisionRecord,
  DialogueNode,
  EvaluationResult,
  PersistedState,
} from './types/scenario';
import { SCENARIOS, SCENARIO_BY_ID } from './data/scenarios';
import { calculateEvaluation } from './utils/engine';
import {
  clearPersistedState,
  loadPersistedState,
  recordActiveSession,
  recordScenarioCompletion,
  removeActiveSession,
  savePlayerName,
} from './utils/storage';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { TopicsView } from './components/TopicsView';
import { BriefingView } from './components/BriefingView';
import { ChatSimulationView } from './components/ChatSimulationView';
import { SummaryView } from './components/SummaryView';
import { HandbookView } from './components/HandbookView';

export default function App() {
  const [state, setState] = useState<PersistedState>(() => loadPersistedState());
  const [view, setView] = useState<AppView>(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') === '1' ? 'topics' : 'home';
  });
  const [activeSection, setActiveSection] = useState<string>('tien-trinh');
  const [selectedScenarioId, setSelectedScenarioId] = useState<string>(
    SCENARIOS[0].id
  );
  const [chatSessionKey, setChatSessionKey] = useState(0);
  const [activeEvaluation, setActiveEvaluation] =
    useState<EvaluationResult | null>(null);

  const selectedScenario = SCENARIO_BY_ID[selectedScenarioId] ?? SCENARIOS[0];
  const selectedIndex = SCENARIOS.findIndex((s) => s.id === selectedScenario.id);
  const nextScenario =
    selectedIndex >= 0 && selectedIndex < SCENARIOS.length - 1
      ? SCENARIOS[selectedIndex + 1]
      : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [view, selectedScenarioId]);

  const handleNavigate = (targetView: AppView, sectionId?: string) => {
    setView(targetView);
    if (sectionId) {
      setActiveSection(sectionId);
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 60);
    }
  };

  const handleSelectScenario = (scenarioId: string) => {
    setSelectedScenarioId(scenarioId);
    setActiveEvaluation(null);
    setView('briefing');
  };

  const handleStartFreshChat = (playerName: string) => {
    const scenario = SCENARIO_BY_ID[selectedScenarioId] ?? SCENARIOS[0];
    const freshSession: ActiveSession = {
      scenarioId: scenario.id,
      currentNodeId: scenario.startNodeId,
      history: [],
      startedAt: new Date().toISOString(),
      playerName,
    };
    const nextState = recordActiveSession(state, freshSession);
    setState(nextState);
    setActiveEvaluation(null);
    setChatSessionKey((k) => k + 1);
    setView('chat');
  };

  const handleResumeChat = (playerName: string) => {
    const existing = state.activeSessions[selectedScenario.id];
    if (existing) {
      const nextState = recordActiveSession(state, {
        ...existing,
        playerName,
      });
      setState(nextState);
    } else {
      setState((prev) => savePlayerName(prev, playerName));
    }
    setActiveEvaluation(null);
    setChatSessionKey((k) => k + 1);
    setView('chat');
  };

  const handleSessionChange = (session: ActiveSession) => {
    setState((prev) => recordActiveSession(prev, session));
  };

  const handleCompleteChat = (
    history: DecisionRecord[],
    endingNode: DialogueNode
  ) => {
    const evaluation = calculateEvaluation(selectedScenario, history, endingNode);
    setState((prev) => recordScenarioCompletion(prev, evaluation));
    setActiveEvaluation(evaluation);
    setView('summary');
  };

  const activePlayerName =
    state.activeSessions[selectedScenario.id]?.playerName ??
    state.playerName ??
    selectedScenario.defaultPlayerName;

  const handleRestartFromChat = () => {
    const nextState = removeActiveSession(state, selectedScenario.id);
    setState(nextState);
    const freshSession: ActiveSession = {
      scenarioId: selectedScenario.id,
      currentNodeId: selectedScenario.startNodeId,
      history: [],
      startedAt: new Date().toISOString(),
      playerName: activePlayerName,
    };
    setState(recordActiveSession(nextState, freshSession));
    setActiveEvaluation(null);
    setChatSessionKey((k) => k + 1);
    setView('chat');
  };

  const handleResetAllProgress = () => {
    const cleared = clearPersistedState();
    setState(cleared);
    setActiveEvaluation(null);
  };

  const savedSession = state.activeSessions[selectedScenario.id];
  const hasValidSavedNode =
    savedSession &&
    selectedScenario.nodes.some((node) => node.id === savedSession.currentNodeId);

  const currentActiveSession: ActiveSession = hasValidSavedNode
    ? savedSession
    : {
        scenarioId: selectedScenario.id,
        currentNodeId: selectedScenario.startNodeId,
        history: [],
        startedAt: new Date().toISOString(),
        playerName: activePlayerName,
      };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-white">
      <Navbar
        currentView={view}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onStartExperience={() => handleNavigate('topics')}
      />

      <main className="flex-1">
        {view === 'home' && (
          <HomeView
            scenarios={SCENARIOS}
            progressMap={state.progress}
            onStartExperience={() => handleNavigate('topics')}
            onSelectScenario={handleSelectScenario}
            onOpenHandbook={() => handleNavigate('handbook', 'cam-nang')}
          />
        )}

        {view === 'topics' && (
          <TopicsView
            scenarios={SCENARIOS}
            playerName={state.playerName}
            progressMap={state.progress}
            activeSessions={state.activeSessions}
            onSelectScenario={handleSelectScenario}
            onBackHome={() => handleNavigate('home')}
            onOpenHandbook={() => handleNavigate('handbook', 'cam-nang')}
          />
        )}

        {view === 'briefing' && (
          <BriefingView
            scenario={selectedScenario}
            savedPlayerName={state.playerName}
            progress={state.progress[selectedScenario.id]}
            activeSession={state.activeSessions[selectedScenario.id]}
            onBack={() => handleNavigate('topics')}
            onStartFresh={handleStartFreshChat}
            onResume={handleResumeChat}
          />
        )}

        {view === 'chat' && (
          <ChatSimulationView
            key={`${selectedScenario.id}-${chatSessionKey}`}
            scenario={selectedScenario}
            playerName={activePlayerName}
            initialSession={currentActiveSession}
            onSessionChange={handleSessionChange}
            onComplete={handleCompleteChat}
            onRestart={handleRestartFromChat}
            onExit={() => handleNavigate('briefing')}
          />
        )}

        {view === 'summary' && activeEvaluation && (
          <SummaryView
            scenario={selectedScenario}
            playerName={activePlayerName}
            evaluation={activeEvaluation}
            nextScenario={nextScenario}
            onReplay={() => handleStartFreshChat(activePlayerName)}
            onNextScenario={handleSelectScenario}
            onBackToTopics={() => handleNavigate('topics')}
          />
        )}

        {view === 'handbook' && (
          <HandbookView
            scenarios={SCENARIOS}
            progressMap={state.progress}
            onSelectScenario={handleSelectScenario}
            onResetProgress={handleResetAllProgress}
          />
        )}
      </main>

      {view !== 'chat' && <Footer onNavigate={handleNavigate} />}
    </div>
  );
}
