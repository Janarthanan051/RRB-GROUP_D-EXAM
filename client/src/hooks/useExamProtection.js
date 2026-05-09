import { useEffect, useState } from "react";

export function useExamProtection(active) {
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [fullscreenWarnings, setFullscreenWarnings] = useState(0);
  const [blockedActions, setBlockedActions] = useState([]);

  useEffect(() => {
    if (!active) {
      return undefined;
    }

    const addBlockedAction = (action) => {
      setBlockedActions((current) => [...current.slice(-7), action]);
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTabSwitchCount((count) => count + 1);
        addBlockedAction("Tab switching detected");
      }
    };

    const handleContextMenu = (event) => {
      event.preventDefault();
      addBlockedAction("Right-click blocked");
    };

    const preventClipboard = (event) => {
      event.preventDefault();
      addBlockedAction(`${event.type} blocked`);
    };

    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        setFullscreenWarnings((count) => count + 1);
        addBlockedAction("Fullscreen exited");
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", preventClipboard);
    document.addEventListener("cut", preventClipboard);
    document.addEventListener("paste", preventClipboard);
    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", preventClipboard);
      document.removeEventListener("cut", preventClipboard);
      document.removeEventListener("paste", preventClipboard);
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [active]);

  return { tabSwitchCount, fullscreenWarnings, blockedActions };
}
