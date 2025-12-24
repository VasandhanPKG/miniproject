import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Mic, MicOff } from 'lucide-react';
import type { DeviceName, VoiceAction } from '../types';

interface VoiceControlProps {
    onCommand: (device: DeviceName, action: VoiceAction) => void;
}

// More robust alias maps for better recognition
const deviceAliases: { [key in DeviceName]: { name: string, aliases: string[] } } = {
    led_red: { name: 'Red LED', aliases: ['red led', 'red light'] },
    led_blue: { name: 'Blue LED', aliases: ['blue led', 'blue light'] },
    relay1: { name: 'Switch 1', aliases: ['relay one', 'relay 1'] },
    relay2: { name: 'Switch 2', aliases: ['relay two', 'relay 2'] },
};

const actionAliases: { [key in VoiceAction]: string[] } = {
    ON: ['turn on', 'switch on', 'activate'],
    OFF: ['turn off', 'switch off', 'deactivate'],
    TOGGLE: ['toggle'],
};

// Ensure this runs only on the client-side where `window` is available.
// FIX: Cast window to `any` to access non-standard SpeechRecognition APIs and fix TS errors.
const SpeechRecognition = typeof window !== 'undefined' && ((window as any).SpeechRecognition || (window as any).webkitSpeechRecognition);
// FIX: Use `any` for the recognition object type to resolve the name collision with the `SpeechRecognition` variable.
let recognition: any | null = null;
if (SpeechRecognition) {
    recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
}

export const VoiceControl: React.FC<VoiceControlProps> = ({ onCommand }) => {
    const [isListening, setIsListening] = useState(false);
    const [feedback, setFeedback] = useState<string | null>(null);
    const [pendingConfirmation, setPendingConfirmation] = useState<{ device: DeviceName; action: 'TOGGLE' } | null>(null);
    
    const feedbackTimeoutRef = useRef<number | null>(null);
    const confirmationTimeoutRef = useRef<number | null>(null);

    // Use a ref to get the latest state in callbacks without re-attaching them
    const pendingConfirmationRef = useRef(pendingConfirmation);
    useEffect(() => {
        pendingConfirmationRef.current = pendingConfirmation;
    }, [pendingConfirmation]);


    const showFeedback = useCallback((message: string, duration: number = 4000) => {
        setFeedback(message);
        if (feedbackTimeoutRef.current) {
            clearTimeout(feedbackTimeoutRef.current);
        }
        feedbackTimeoutRef.current = window.setTimeout(() => {
            setFeedback(null);
        }, duration);
    }, []);

    const clearTimeouts = () => {
        if (feedbackTimeoutRef.current) clearTimeout(feedbackTimeoutRef.current);
        if (confirmationTimeoutRef.current) clearTimeout(confirmationTimeoutRef.current);
    };

    const cancelConfirmation = useCallback((message?: string) => {
        if (message) showFeedback(message);
        setPendingConfirmation(null);
        if (confirmationTimeoutRef.current) clearTimeout(confirmationTimeoutRef.current);
    }, [showFeedback]);


    const processCommand = useCallback((transcript: string) => {
        const command = transcript.toLowerCase();

        // Step 1: Check if we are waiting for a confirmation
        if (pendingConfirmationRef.current) {
            const { device } = pendingConfirmationRef.current;
            const friendlyDeviceName = deviceAliases[device].name;

            if (command.includes('yes') || command.includes('confirm')) {
                onCommand(device, 'TOGGLE');
                showFeedback(`OK: Toggled ${friendlyDeviceName}`);
            } else if (command.includes('no') || command.includes('cancel')) {
                showFeedback('Toggle cancelled.');
            } else {
                showFeedback(`Did not understand. Please say 'yes' or 'no'. Toggle cancelled.`);
            }
            setPendingConfirmation(null); // Clear confirmation state regardless of response
            return;
        }

        // Step 2: Parse command to find action and device
        let action: VoiceAction | null = null;
        let device: DeviceName | null = null;

        // Prioritize 'toggle' to avoid conflict with 'switch on/off'
        if (actionAliases['TOGGLE'].some(alias => command.includes(alias))) {
            action = 'TOGGLE';
        } else {
            for (const [act, aliases] of Object.entries(actionAliases)) {
                if (act === 'TOGGLE') continue;
                if (aliases.some(alias => command.includes(alias))) {
                    action = act as VoiceAction;
                    break;
                }
            }
        }

        for (const [dev, { aliases }] of Object.entries(deviceAliases)) {
            if (aliases.some(alias => command.includes(alias))) {
                device = dev as DeviceName;
                break;
            }
        }
        
        // Step 3: Execute or ask for confirmation
        if (action && device) {
            const friendlyDeviceName = deviceAliases[device].name;
            if (action === 'TOGGLE') {
                // Ask for confirmation
                setPendingConfirmation({ device, action: 'TOGGLE' });
                showFeedback(`Toggle ${friendlyDeviceName}? Say 'yes' or 'no'.`, 10000);
                
                // Set a timeout to auto-cancel
                confirmationTimeoutRef.current = window.setTimeout(() => {
                    // Check ref to see if it's still the same pending command
                    if (pendingConfirmationRef.current?.device === device) {
                       cancelConfirmation('Confirmation timed out.');
                    }
                }, 10000);

            } else {
                // Execute immediately for ON/OFF
                onCommand(device, action);
                showFeedback(`OK: ${action.charAt(0) + action.slice(1).toLowerCase()} ${friendlyDeviceName}`);
            }
        } else {
            showFeedback(`Command not recognized: "${transcript}"`);
        }
    }, [onCommand, showFeedback, cancelConfirmation]);

    useEffect(() => {
        if (!recognition) return;

        recognition.onstart = () => {
            setIsListening(true);
        };

        recognition.onresult = (event: any) => {
            const transcript = event.results[event.results.length - 1][0].transcript;
            processCommand(transcript);
        };

        recognition.onerror = (event: any) => {
            if (event.error === 'no-speech' || event.error === 'audio-capture') {
                if(!pendingConfirmationRef.current) showFeedback('Could not hear you. Please try again.');
            } else if (event.error === 'not-allowed') {
                 showFeedback('Microphone access denied.');
                 cancelConfirmation();
            } else {
                 showFeedback(`Error: ${event.error}`);
                 cancelConfirmation();
            }
        };

        recognition.onend = () => {
            // If we are waiting for confirmation, immediately restart listening
            if (pendingConfirmationRef.current) {
                try {
                    recognition.start();
                } catch (e) {
                    console.error("Could not restart recognition:", e);
                    setIsListening(false);
                    cancelConfirmation('Voice recognition error.');
                }
            } else {
                setIsListening(false);
            }
        };
        
        return () => {
            clearTimeouts();
            if(recognition) {
                recognition.onstart = null;
                recognition.onresult = null;
                recognition.onerror = null;
                recognition.onend = null;
                recognition.abort();
            }
        };
    }, [processCommand, showFeedback, cancelConfirmation]);


    const handleToggleListening = () => {
        if (!recognition) {
            showFeedback('Voice recognition is not supported by your browser.');
            return;
        }
        if (isListening) {
            // User manually stops listening, cancel any pending confirmation
            cancelConfirmation('Voice command cancelled.');
            recognition.stop();
            setIsListening(false); // Force UI update immediately
        } else {
            try {
                if (!pendingConfirmation) {
                    showFeedback('Listening...', 2000);
                }
                recognition.start();
            } catch (error) {
                console.error("Could not start recognition:", error);
                setIsListening(false);
            }
        }
    };
    
    if (!recognition) return null; // Don't render if not supported

    return (
        <>
            {feedback && (
                <div className="fixed bottom-24 right-8 bg-gray-700 text-white text-sm py-2 px-4 rounded-lg shadow-lg z-50 transition-opacity duration-300" role="status" aria-live="polite">
                    {feedback}
                </div>
            )}
            <button
                onClick={handleToggleListening}
                className={`fixed bottom-8 right-8 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-lg transition-all duration-300 z-50 transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 ${
                    isListening ? 'bg-red-600 animate-pulse focus:ring-red-500' : 'bg-cyan-600 hover:bg-cyan-500 focus:ring-cyan-500'
                }`}
                aria-label={isListening ? 'Stop listening for voice commands' : 'Start listening for voice commands'}
                aria-pressed={isListening}
            >
                {isListening ? <MicOff size={28} /> : <Mic size={28} />}
            </button>
        </>
    );
};
