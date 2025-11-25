"use client";

import { useCallback, useReducer } from 'react';
import { api } from '@/lib/hooks/auth/authApi';
import { STORAGE_KEYS } from '@/lib/hooks/auth/authConstants';
import { DEBUG_LOGS } from '@/lib/config/appConfig';
import { initialTikTokState, tiktokReducer } from './Reducers/tiktokReducer';
import type { TikTokCreateTokenResponse } from './types/tiktokTypes';

export default function useTiktokAuth() {
  const [state, dispatch] = useReducer(tiktokReducer, initialTikTokState);

  const initiateTikTokConnect = useCallback(async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    dispatch({ type: 'SET_ERROR', payload: null });
    dispatch({ type: 'SET_AUTH_URL', payload: null });
    dispatch({ type: 'SET_SUCCESS', payload: false });

    return new Promise<void>((resolve, reject) => {
      try {
        const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
        if (!token) {
          throw new Error('You must be logged in to connect TikTok');
        }

        api.post<TikTokCreateTokenResponse>(
          '/tiktok/create-token',
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        ).then((res) => {
          if (DEBUG_LOGS) console.log('🎵 TikTok create-token response:', res.data);

          const authUrl = res.data?.data?.auth_url;
          if (res.data.success && authUrl) {
            dispatch({ type: 'SET_AUTH_URL', payload: authUrl });
            dispatch({ type: 'SET_SUCCESS', payload: true });

            const popupWidth = 640;
            const popupHeight = 780;
            const left = Math.max(0, (window.screenX || window.screenLeft || 0) + (window.outerWidth - popupWidth) / 2);
            const top = Math.max(0, (window.screenY || window.screenTop || 0) + (window.outerHeight - popupHeight) / 2);
            const features = `popup=yes,toolbar=no,menubar=no,location=yes,status=no,scrollbars=yes,resizable=yes,width=${popupWidth},height=${popupHeight},left=${left},top=${top}`;

            const popup = window.open(authUrl, 'tiktok_oauth_popup', features);
            if (!popup || popup.closed || typeof popup.closed === 'undefined') {
              if (DEBUG_LOGS) console.warn('Popup blocked; redirecting current tab to TikTok');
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

              if (event.data.type === 'TIKTOK_AUTH_SUCCESS') {
                window.removeEventListener('message', messageListener);
                clearInterval(checkInterval);
                popup.close();
                dispatch({ type: 'SET_SUCCESS', payload: true });
                dispatch({ type: 'SET_LOADING', payload: false });
                resolve();
              } else if (event.data.type === 'TIKTOK_AUTH_ERROR') {
                window.removeEventListener('message', messageListener);
                clearInterval(checkInterval);
                popup.close();
                const error = event.data.error || 'TikTok authentication failed';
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
            throw new Error(res.data?.message || 'Failed to get TikTok auth URL');
          }
        }).catch((err: unknown) => {
          const message = err instanceof Error ? err.message : 'Failed to initiate TikTok auth';
          dispatch({ type: 'SET_ERROR', payload: message });
          dispatch({ type: 'SET_LOADING', payload: false });
          if (DEBUG_LOGS) console.error('❌ TikTok connect error:', err);
          reject(err);
        });
      } catch (err: unknown) {
        const message = err instanceof Error ? err.message : 'Failed to initiate TikTok auth';
        dispatch({ type: 'SET_ERROR', payload: message });
        dispatch({ type: 'SET_LOADING', payload: false });
        if (DEBUG_LOGS) console.error('❌ TikTok connect error:', err);
        reject(err);
      }
    });
  }, []);

  return {
    ...state,
    initiateTikTokConnect,
  };
}
