import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

export default function TimerApp() {
  const [timeLeft, setTimeLeft] = useState(15 * 60 * 1000);
  const [isRunning, setIsRunning] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [history, setHistory] = useState([]);
  const [searchTerm, setSearchTerm] = useState(""); // Search term for filtering
  const intervalRef = useRef(null);

  // Email reminder state
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [remindAt, setRemindAt] = useState("");
  const [notification, setNotification] = useState("");
  const [notifType, setNotifType] = useState("success");

  // Auto-hide notification
  useEffect(() => {
    if (notification) {
      const timer = setTimeout(() => setNotification(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [notification]);

  // Timer logic
  useEffect(() => {
    if (isRunning && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1000) {
            clearInterval(intervalRef.current);
            setIsRunning(false);
            return 0;
          }
          return prev - 1000;
        });
      }, 1000);
    }
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const hours = Math.floor(totalSeconds / 3600)
      .toString()
      .padStart(2, "0");
    const minutes = Math.floor((totalSeconds % 3600) / 60)
      .toString()
      .padStart(2, "0");
    const seconds = (totalSeconds % 60).toString().padStart(2, "0");
    return `${hours}:${minutes}:${seconds}`;
  };

  const handleStart = () => timeLeft > 0 && setIsRunning(true);
  const handlePause = () => {
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(15 * 60 * 1000);
  };
  const setPreset = (minutes) => {
    setIsRunning(false);
    setTimeLeft(minutes * 60 * 1000);
  };

  const handleSaveReminder = async () => {
    if (!email || !remindAt) {
      setNotifType("error");
      setNotification("Please enter email and remind time.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:3000/reminders/create", {
        email,
        message,
        remindAt,
      });

      if (res.data.success) {
        const remindTime = new Date(remindAt).getTime();
        const now = Date.now();
        const newTimeLeft = Math.max(remindTime - now, 0);
        setTimeLeft(newTimeLeft);
        setIsRunning(true);

        setNotifType("success");
        setNotification(`Reminder set successfully for ${email}!`);
        setEmail("");
        setMessage("");
        setRemindAt("");
        setShowSettings(false);
      }
    } catch (err) {
      console.error(err);
      setNotifType("error");
      setNotification("Error setting reminder.");
    }
  };

  const fetchHistory = async () => {
    try {
      const res = await axios.get("http://localhost:3000/reminders/history");
      if (res.data.success) {
        setHistory(res.data.reminders);
        setShowHistory(true);
      }
    } catch (err) {
      console.error(err);
      setNotifType("error");
      setNotification("Failed to fetch reminder history.");
    }
  };

  // Toggle mutually exclusive panels
  const toggleSettings = () => {
    setShowSettings(!showSettings);
    if (!showSettings) setShowHistory(false);
  };

  const toggleHistory = () => {
    setShowHistory(!showHistory);
    if (!showHistory) setShowSettings(false);
    if (!showHistory) fetchHistory(); // Fetch history only when opening
  };

  // Filtered history based on search term
  const filteredHistory = history.filter((item) =>
    item.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-700 p-4 relative">
      {/* Notification */}
      {notification && (
        <div
          className={`absolute top-5 right-5 px-4 py-2 rounded shadow-lg text-white font-semibold ${
            notifType === "success" ? "bg-green-500" : "bg-red-500"
          }`}
        >
          {notification}
        </div>
      )}

      <div className="bg-gray-100 rounded-3xl shadow-xl p-6 w-full max-w-md">
        {/* Title + Clock */}
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            ⏱ Pulse
          </h1>
          <div className="px-3 py-1 bg-gray-200 rounded text-gray-700 text-sm font-mono">
            {new Date().toLocaleTimeString()}
          </div>
        </div>

        {/* Timer Display */}
        <div className="bg-gray-800 text-white text-4xl font-bold text-center py-6 rounded-xl mb-6 shadow-inner">
          {formatTime(timeLeft)}
        </div>

        {/* Controls */}
        <div className="flex justify-between mb-6">
          <button
            onClick={handleStart}
            className="bg-red-400 hover:bg-red-500 text-white font-bold py-2 px-6 rounded-lg shadow"
          >
            START
          </button>
          <button
            onClick={handlePause}
            className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-lg shadow"
          >
            PAUSE
          </button>
          <button
            onClick={handleReset}
            className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-6 rounded-lg shadow"
          >
            RESET
          </button>
        </div>

        {/* Preset + Settings + History Buttons */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {[1, 5, 10, 15, 30, 45].map((m) => (
            <button
              key={m}
              onClick={() => setPreset(m)}
              className="bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-2 rounded-lg shadow"
            >
              {m} Min
            </button>
          ))}
          <button
            onClick={toggleSettings}
            className="col-span-1 bg-red-300 hover:bg-red-400 text-gray-900 font-semibold py-2 rounded-lg shadow"
          >
            Settings
          </button>
          <button
            onClick={toggleHistory}
            className="col-span-2 bg-blue-400 hover:bg-blue-500 text-white font-semibold py-2 rounded-lg shadow"
          >
            View History
          </button>
        </div>

        {/* Settings Panel */}
        {showSettings && (
          <div className="bg-gray-200 p-4 rounded-xl shadow-inner space-y-4 mb-4">
            <h2 className="font-bold text-lg text-gray-800">
              📧 Email Reminder Settings
            </h2>

            <div>
              <label className="block text-gray-600 text-sm mb-1">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full p-2 rounded-lg bg-white border border-gray-300 text-gray-800"
              />
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Reminder Message
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Your timer has completed"
                className="w-full p-2 rounded-lg bg-white border border-gray-300 text-gray-800"
                rows={2}
              />
            </div>

            <div>
              <label className="block text-gray-600 text-sm mb-1">
                Remind At
              </label>
              <input
                type="datetime-local"
                value={remindAt}
                onChange={(e) => setRemindAt(e.target.value)}
                className="w-full p-2 rounded-lg bg-white border border-gray-300 text-gray-800"
              />
            </div>

            <div className="flex justify-center space-x-4">
              <button
                onClick={handleSaveReminder}
                className="bg-gray-400 hover:bg-gray-500 text-white font-bold py-2 px-6 rounded-lg shadow"
              >
                Save
              </button>
              <button
                onClick={() => setShowSettings(false)}
                className="bg-gray-800 hover:bg-gray-900 text-white font-bold py-2 px-6 rounded-lg shadow"
              >
                Cancel
              </button>
            </div>
          </div>
        )}

        {/* History Panel */}
        {showHistory && (
          <div className="bg-gray-100 p-4 rounded-xl shadow-inner space-y-2 max-h-64 overflow-y-auto">
            <h2 className="font-bold text-lg text-gray-800 mb-2">📜 Reminder History</h2>

            {/* Search Box */}
            <input
              type="text"
              placeholder="Search by email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full p-2 mb-2 rounded-lg border border-gray-300 text-gray-800"
            />

            {filteredHistory.length === 0 ? (
              <p className="text-gray-600">No reminders found.</p>
            ) : (
              filteredHistory.map((item) => (
                <div
                  key={item._id}
                  className="bg-gray-200 p-2 rounded mb-1 flex justify-between items-center"
                >
                  <div className="text-sm text-gray-800">
                    <p>
                      <strong>Email:</strong> {item.email}
                    </p>
                    <p>
                      <strong>Message:</strong> {item.message}
                    </p>
                    <p>
                      <strong>Remind At:</strong> {new Date(item.remindAt).toLocaleString()}
                    </p>
                    <p>
                      <strong>Sent:</strong> {item.sent ? "Yes" : "No"}
                    </p>
                  </div>
                </div>
              ))
            )}
            <button
              onClick={() => setShowHistory(false)}
              className="w-full bg-red-400 hover:bg-red-500 text-white font-bold py-2 px-6 rounded-lg shadow mt-2"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
