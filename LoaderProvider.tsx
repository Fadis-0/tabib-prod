
import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import LoadingBar, { LoadingBarRef } from 'react-top-loading-bar';

interface LoaderContextType {
  startLoading: () => void;
  finishLoading: () => void;
  withLoading: <T>(promise: Promise<T>) => Promise<T>;
}

const LoaderContext = createContext<LoaderContextType | undefined>(undefined);

export const useLoader = () => {
  const context = useContext(LoaderContext);
  if (!context) {
    throw new Error('useLoader must be used within a LoaderProvider');
  }
  return context;
};

export const LoaderProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const loadingBarRef = useRef<LoadingBarRef>(null);

  const startLoading = useCallback(() => {
    loadingBarRef.current?.continuousStart();
  }, []);

  const finishLoading = useCallback(() => {
    loadingBarRef.current?.complete();
  }, []);

  const withLoading = useCallback(async <T,>(promise: Promise<T>): Promise<T> => {
    startLoading();
    try {
      return await promise;
    } finally {
      finishLoading();
    }
  }, [startLoading, finishLoading]);

  return (
    <LoaderContext.Provider value={{ startLoading, finishLoading, withLoading }}>
      <LoadingBar color='#06b6d4' ref={loadingBarRef} height={3} />
      {children}
    </LoaderContext.Provider>
  );
};
