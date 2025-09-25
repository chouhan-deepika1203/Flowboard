/**
 * Generate a simple unique ID for tasks
 * This is a simple implementation that should be sufficient for our use case
 */
export const generateId = (): string => {
  return `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};

