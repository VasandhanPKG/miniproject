
import React, { useState, useEffect } from 'react';
import { Clock, Timer as TimerIcon, Trash2, PlusCircle } from 'lucide-react';
import type { DeviceName, DeviceStatus, Schedule, Timer, DevicesState } from '../types';

interface SchedulerProps {
    setDeviceState: (device: DeviceName, status: DeviceStatus) => Promise<void>;
    devices: DevicesState | null;
}

const formatDeviceName = (id: string): string => {
  if (id === 'led_red') return 'Red LED';
  if (id === 'led_blue') return 'Blue LED';
  return id.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
};

const actionOptions: { value: DeviceStatus; label: string }[] = [
    { value: 'ON', label: 'Turn ON' },
    { value: 'OFF', label: 'Turn OFF' },
];

export const Scheduler: React.FC<SchedulerProps> = ({ setDeviceState, devices }) => {
    const [schedules, setSchedules] = useState<Schedule[]>([]);
    const [timers, setTimers] = useState<Timer[]>([]);
    const [currentTime, setCurrentTime] = useState(() => new Date());
    const [activeForm, setActiveForm] = useState<'schedule' | 'timer'>('schedule');

    const deviceOptions = React.useMemo(() => {
        if (!devices) return [];
        return Object.keys(devices).map(key => ({
            value: key,
            label: formatDeviceName(key),
        }));
    }, [devices]);

    // Form states
    const [scheduleDevice, setScheduleDevice] = useState<DeviceName>('');
    const [scheduleAction, setScheduleAction] = useState<DeviceStatus>('ON');
    const [scheduleTime, setScheduleTime] = useState('12:00');
    
    const [timerDevice, setTimerDevice] = useState<DeviceName>('');
    const [timerAction, setTimerAction] = useState<DeviceStatus>('OFF');
    const [timerMinutes, setTimerMinutes] = useState('5');
    const [timerSeconds, setTimerSeconds] = useState('0');

    // Effect to set default device when options load
    useEffect(() => {
        if (deviceOptions.length > 0) {
            if (!scheduleDevice || !devices?.[scheduleDevice]) setScheduleDevice(deviceOptions[0].value);
            if (!timerDevice || !devices?.[timerDevice]) setTimerDevice(deviceOptions[0].value);
        }
    }, [deviceOptions, scheduleDevice, timerDevice, devices]);

    useEffect(() => {
        try {
            const storedSchedules = localStorage.getItem('smart_switch_schedules');
            if (storedSchedules) setSchedules(JSON.parse(storedSchedules));
            const storedTimers = localStorage.getItem('smart_switch_timers');
            if (storedTimers) setTimers(JSON.parse(storedTimers));
        } catch (error) {
            console.error("Failed to load from localStorage", error);
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('smart_switch_schedules', JSON.stringify(schedules));
    }, [schedules]);

    useEffect(() => {
        localStorage.setItem('smart_switch_timers', JSON.stringify(timers));
    }, [timers]);

    useEffect(() => {
        const intervalId = setInterval(() => {
            const now = new Date();
            setCurrentTime(now);

            const [h, m] = now.toTimeString().split(':');
            const currentTimeString = `${h}:${m}`;
            
            const dueSchedules = schedules.filter(schedule => schedule.time === currentTimeString);
            if (dueSchedules.length > 0) {
                dueSchedules.forEach(schedule => {
                    setDeviceState(schedule.device, schedule.action);
                });
                setSchedules(prev => prev.filter(s => !dueSchedules.find(ds => ds.id === s.id)));
            }

            const expiredTimers = timers.filter(timer => now.getTime() >= timer.endTime);
            if (expiredTimers.length > 0) {
                expiredTimers.forEach(timer => {
                    setDeviceState(timer.device, timer.action);
                });
                setTimers(prev => prev.filter(t => !expiredTimers.find(et => et.id === t.id)));
            }
        }, 1000);

        return () => clearInterval(intervalId);
    }, [schedules, timers, setDeviceState]);

    const handleAddSchedule = (e: React.FormEvent) => {
        e.preventDefault();
        setSchedules(prev => [...prev, { id: crypto.randomUUID(), device: scheduleDevice, action: scheduleAction, time: scheduleTime }]);
    };

    const handleDeleteSchedule = (id: string) => {
        setSchedules(prev => prev.filter(s => s.id !== id));
    };

    const handleAddTimer = (e: React.FormEvent) => {
        e.preventDefault();
        const durationMs = (parseInt(timerMinutes, 10) * 60 + parseInt(timerSeconds, 10)) * 1000;
        if (isNaN(durationMs) || durationMs <= 0) return;
        setTimers(prev => [...prev, { id: crypto.randomUUID(), device: timerDevice, action: timerAction, endTime: Date.now() + durationMs }]);
    };

    const handleDeleteTimer = (id: string) => {
        setTimers(prev => prev.filter(t => t.id !== id));
    };

    const formatRemainingTime = (endTime: number) => {
        const remainingMs = Math.max(0, endTime - currentTime.getTime());
        const totalSeconds = Math.floor(remainingMs / 1000);
        const minutes = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
        const seconds = (totalSeconds % 60).toString().padStart(2, '0');
        return `${minutes}:${seconds}`;
    };

    const renderSelect = (value: string, onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void, options: {value: string, label: string}[]) => (
        <select value={value} onChange={onChange} className="w-full bg-gray-900/50 border border-gray-600 rounded-md p-2 focus:ring-cyan-500 focus:border-cyan-500 transition">
            {options.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
        </select>
    );

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-lg">
                <div className="flex border-b border-gray-700 mb-4">
                    <button onClick={() => setActiveForm('schedule')} className={`py-2 px-4 text-sm font-medium transition ${activeForm === 'schedule' ? 'border-b-2 border-cyan-400 text-cyan-400' : 'text-gray-400 hover:text-white'}`}>Schedule</button>
                    <button onClick={() => setActiveForm('timer')} className={`py-2 px-4 text-sm font-medium transition ${activeForm === 'timer' ? 'border-b-2 border-cyan-400 text-cyan-400' : 'text-gray-400 hover:text-white'}`}>Timer</button>
                </div>
                {activeForm === 'schedule' ? (
                    <form onSubmit={handleAddSchedule} className="space-y-4">
                        <h3 className="text-lg font-semibold text-gray-200">Add New Schedule</h3>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Device</label>
                            {renderSelect(scheduleDevice, e => setScheduleDevice(e.target.value as DeviceName), deviceOptions)}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Action</label>
                                {renderSelect(scheduleAction, e => setScheduleAction(e.target.value as DeviceStatus), actionOptions)}
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-1">Time</label>
                                <input type="time" value={scheduleTime} onChange={e => setScheduleTime(e.target.value)} className="w-full bg-gray-900/50 border border-gray-600 rounded-md p-2 focus:ring-cyan-500 focus:border-cyan-500 transition" />
                            </div>
                        </div>
                        <button type="submit" className="w-full flex items-center justify-center py-2 px-4 bg-cyan-600 hover:bg-cyan-500 rounded-lg text-white font-bold transition">
                            <PlusCircle className="w-5 h-5 mr-2" /> Add Schedule
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleAddTimer} className="space-y-4">
                         <h3 className="text-lg font-semibold text-gray-200">Start New Timer</h3>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Device</label>
                            {renderSelect(timerDevice, e => setTimerDevice(e.target.value as DeviceName), deviceOptions)}
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Action</label>
                            {renderSelect(timerAction, e => setTimerAction(e.target.value as DeviceStatus), actionOptions)}
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-400 mb-1">Duration</label>
                            <div className="grid grid-cols-2 gap-4">
                                <input type="number" min="0" max="59" value={timerMinutes} onChange={e => setTimerMinutes(e.target.value)} placeholder="Mins" className="w-full bg-gray-900/50 border border-gray-600 rounded-md p-2 focus:ring-cyan-500 focus:border-cyan-500 transition" />
                                <input type="number" min="0" max="59" value={timerSeconds} onChange={e => setTimerSeconds(e.target.value)} placeholder="Secs" className="w-full bg-gray-900/50 border border-gray-600 rounded-md p-2 focus:ring-cyan-500 focus:border-cyan-500 transition" />
                            </div>
                        </div>
                        <button type="submit" className="w-full flex items-center justify-center py-2 px-4 bg-green-600 hover:bg-green-500 rounded-lg text-white font-bold transition">
                            <PlusCircle className="w-5 h-5 mr-2" /> Start Timer
                        </button>
                    </form>
                )}
            </div>
            
            <div className="space-y-6">
                <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-200 mb-3 flex items-center"><Clock className="w-5 h-5 mr-2 text-cyan-400"/>Active Schedules</h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                        {schedules.length === 0 && <p className="text-sm text-gray-500">No active schedules.</p>}
                        {schedules.map(s => (
                            <div key={s.id} className="bg-gray-900/50 p-3 rounded-lg flex justify-between items-center text-sm">
                                <div>
                                    <span className="font-bold text-gray-300">{formatDeviceName(s.device)}</span>
                                    <span className={`ml-2 font-semibold ${s.action === 'ON' ? 'text-green-400' : 'text-red-400'}`}>{s.action}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-mono bg-gray-700/50 px-2 py-1 rounded text-cyan-300">{s.time}</span>
                                    <button onClick={() => handleDeleteSchedule(s.id)} className="text-gray-500 hover:text-red-500 transition"><Trash2 className="w-4 h-4"/></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
                 <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 shadow-lg">
                    <h3 className="text-lg font-semibold text-gray-200 mb-3 flex items-center"><TimerIcon className="w-5 h-5 mr-2 text-green-400"/>Active Timers</h3>
                    <div className="space-y-2 max-h-48 overflow-y-auto pr-2">
                        {timers.length === 0 && <p className="text-sm text-gray-500">No active timers.</p>}
                        {timers.map(t => (
                            <div key={t.id} className="bg-gray-900/50 p-3 rounded-lg flex justify-between items-center text-sm">
                                <div>
                                    <span className="font-bold text-gray-300">{formatDeviceName(t.device)}</span>
                                    <span className={`ml-2 font-semibold ${t.action === 'ON' ? 'text-green-400' : 'text-red-400'}`}>{t.action}</span>
                                </div>
                                <div className="flex items-center gap-4">
                                    <span className="font-mono bg-gray-700/50 px-2 py-1 rounded text-green-300">{formatRemainingTime(t.endTime)}</span>
                                    <button onClick={() => handleDeleteTimer(t.id)} className="text-gray-500 hover:text-red-500 transition"><Trash2 className="w-4 h-4"/></button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};
