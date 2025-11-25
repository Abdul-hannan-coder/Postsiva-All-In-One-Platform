"use client";

import { useCallback, useReducer } from 'react';
import { api } from '@/lib/hooks/auth/authApi';
import { STORAGE_KEYS } from '@/lib/hooks/auth/authConstants';
import { DEBUG_LOGS } from '@/lib/config/appConfig';
import { initialPinterestState, pinterestReducer } from './Reducers/pinterestReducer';
import type { PinterestCreateTokenResponse } from './types/pinterestTypes';

export default function usePinterestAuth() {
  const [state, dispatch] = useReducer(pinterestReducer, initialPinterestState);

  const initiatePinterestConnect = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    dispatch({ type: 'SET_AUTH_URL', payload: null });
    dispatch({ type: 'SET_SUCCESS', payload: false });

    return new Promise<void>((resolve, reject) => {
      try {
        const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
        if (!token) {
          throw new Error('You must be logged in to connect Pinterest');
        }

        api.post<PinterestCreateTokenResponse>(
          '/pinterest/create-token',
          {},
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        ).then((res) => {
          if (DEBUG_LOGS) console.log('📌 Pinterest create-token response:', res.data);

          const raw = res.data;
          const authUrl = 'auth_url' in raw 
            ? raw.auth_url 
            : ('data' in raw ? raw.data?.auth_url : undefined);
          const success = ('success' in raw && typeof raw.success === 'boolean' ? raw.success : true) && !!authUrl;

          if (success && authUrl) {
            dispatch({ type: 'SET_AUTH_URL', payload: authUrl });
            dispatch({ type: 'SET_SUCCESS', payload: true });

            const popupWidth = 640;
            const popupHeight = 780;
            const left = Math.max(0, (window.screenX || window.screenLeft || 0) + (window.outerWidth - popupWidth) / 2);
            const top = Math.max(0, (window.screenY || window.screenTop || 0) + (window.outerHeight - popupHeight) / 2);
            const features = `popup=yes,toolbar=no,menubar=no,location=yes,status=no,scrollbars=yes,resizable=yes,width=${popupWidth},height=${popupHeight},left=${left},top=${top}`;

            const popup = window.open(authUrl, 'pinterest_oauth_popup', features);
            if (!popup || popup.closed || typeof popup.closed === 'undefined') {
              if (DEBUG_LOGS) console.warn('Popup blocked; redirecting current tab to Pinterest');
              window.location.href = authUrl;
              reject(new Error('Popup blocked'));
              return;
            }

            try { popup.focus(); } catch {}

            const messageListener = (event: MessageEvent) => {
              const allowedOrigins = [
                window.location.origin,
                'https://postsiva-all-in-one-platform-one.vercel.app',
                'http://localhost:3000',
              ];
              if (!allowedOrigins.some(allowed => event.origin === allowed || event.origin.includes('postsiva.com'))) {
                return;
              }

              if (event.data.type === 'PINTEREST_AUTH_SUCCESS') {
                window.removeEventListener('message', messageListener);
                clearInterval(checkInterval);
                popup.close();
                dispatch({ type: 'SET_SUCCESS', payload: true });
                dispatch({ type: 'SET_LOADING', payload: false });
                resolve();
              } else if (event.data.type === 'PINTEREST_AUTH_ERROR') {
                window.removeEventListener('message', messageListener);
                clearInterval(checkInterval);
                popup.close();
                const error = event.data.error || 'Pinterest authentication failed';
                dispatch({ type: 'SET_ERROR', payload: error });
                dispatch({ type: 'SET_LOADING', payload: false });
                reject(new Error(error));
              }
            };

            window.addEventListener('message', messageListener);

            const checkInterval = setInterval(() => {
              if (popup.closed) {
                clearInterval(checkInterval);
                window.removeEventListener('message', messageListener);
                dispatch({ type: 'SET_LOADING', payload: false });
                reject(new Error('Authentication cancelled'));
              }
            }, 1000);
          } else {
            throw new Error('message' in raw ? raw.message : 'Failed to get Pinterest auth URL');
          }
        }).catch((err: unknown) => {
          const message = err instanceof Error ? err.message : 'Failed to initiate Pinterest auth';
          dispatch({ type: 'SET_ERROR', payload: message });
          dispatch({ type: 'SET_LOADING', payload: false });
          if (DEBUG_LOGS) console.error('❌ Pinterest connect error:', err);
          reject(err);
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to initiate Pinterest auth';
        dispatch({ type: 'SET_ERROR', payload: message });
        dispatch({ type: 'SET_LOADING', payload: false });
        if (DEBUG_LOGS) console.error('❌ Pinterest connect error:', err);
        reject(err);
      }
    });
  }, []);

  return {
    ...state,
    initiatePinterestConnect,
  };
}
