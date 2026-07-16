'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, EyeOff, Save, CheckCircle, XCircle, AlertCircle, RefreshCw, Key, Cpu, HelpCircle } from 'lucide-react';
import { getSettings, saveSettings, testConnection, type AISettings } from '@/services/settingsService';
import { toast } from 'sonner';

export function SettingsPanel() {
  const [settings, setSettings] = useState<AISettings>({
    activeProvider: 'gemini',
    geminiApiKey: '',
    geminiModel: 'gemini-2.5-flash',
    groqApiKey: '',
    groqModel: 'llama-3.3-70b-versatile',
    ollamaUrl: 'http://localhost:11434',
    ollamaModel: 'llama3',
    batchSize: 5,
  });

  const [activeTab, setActiveTab] = useState<'gemini' | 'groq' | 'ollama'>('gemini');
  const [showKeys, setShowKeys] = useState<{ [key: string]: boolean }>({ gemini: false, groq: false });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getSettings();
        setSettings(data);
        setActiveTab(data.activeProvider);
      } catch (err) {
        toast.error('Failed to load settings from server');
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleChange = (field: keyof AISettings, value: string | number) => {
    setSettings((prev) => ({
      ...prev,
      [field]: value,
    }));
    // Clear test result when fields change
    if (testResult) setTestResult(null);
  };

  const handleToggleKey = (provider: 'gemini' | 'groq') => {
    setShowKeys((prev) => ({ ...prev, [provider]: !prev[provider] }));
  };

  const handleTestConnection = async () => {
    setTesting(true);
    setTestResult(null);

    const payload = {
      provider: activeTab,
      geminiApiKey: settings.geminiApiKey,
      geminiModel: settings.geminiModel,
      groqApiKey: settings.groqApiKey,
      groqModel: settings.groqModel,
      ollamaUrl: settings.ollamaUrl,
      ollamaModel: settings.ollamaModel,
    };

    try {
      const res = await testConnection(payload);
      if (res.success) {
        setTestResult({ success: true, message: res.message });
        toast.success(`✓ Connection to ${activeTab.toUpperCase()} verified successfully!`);
      } else {
        setTestResult({ success: false, message: res.message });
        toast.error(`✗ Connection verification failed.`);
      }
    } catch (err: any) {
      const errMsg = err?.response?.data?.message || err?.message || 'Connection test failed';
      setTestResult({ success: false, message: errMsg });
      toast.error(`✗ Verification failed: ${errMsg}`);
    } finally {
      setTesting(false);
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...settings, activeProvider: activeTab };
      const updated = await saveSettings(payload);
      setSettings(updated);
      toast.success('✓ Settings updated and saved successfully.');
    } catch (err) {
      toast.error('Failed to save settings configurations.');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-[400px] flex-col items-center justify-center space-y-4">
        <RefreshCw className="h-8 w-8 animate-spin text-violet-600" />
        <p className="text-sm font-medium text-slate-500">Loading AI configuration panel...</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Page Header */}
      <div className="space-y-2">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-violet-600">Configuration</p>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">AI Providers & Settings</h1>
        <p className="max-w-2xl text-base leading-7 text-slate-600">
          Configure API credentials, switch active LLM models, and verify endpoint connectivity in real-time.
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-8">
        {/* Selector Tabs */}
        <div className="grid gap-4 md:grid-cols-3">
          {/* Gemini Tab */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('gemini');
              setTestResult(null);
            }}
            className={`relative flex flex-col items-start rounded-3xl border p-6 text-left transition duration-200 outline-none ${
              activeTab === 'gemini'
                ? 'border-violet-600 bg-violet-50/40 ring-1 ring-violet-600'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-violet-600 text-white shadow-md shadow-violet-200">
              <span className="text-lg font-bold">G</span>
            </div>
            <p className="mt-4 font-semibold text-slate-900">Google Gemini</p>
            <p className="mt-1 text-xs text-slate-500">Fast, state-of-the-art reasoning (Default)</p>
            {activeTab === 'gemini' && (
              <span className="absolute top-4 right-4 flex h-2 w-2 rounded-full bg-violet-600" />
            )}
          </button>

          {/* Groq Tab */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('groq');
              setTestResult(null);
            }}
            className={`relative flex flex-col items-start rounded-3xl border p-6 text-left transition duration-200 outline-none ${
              activeTab === 'groq'
                ? 'border-violet-600 bg-violet-50/40 ring-1 ring-violet-600'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-600 text-white shadow-md shadow-emerald-200">
              <Cpu className="h-5 w-5" />
            </div>
            <p className="mt-4 font-semibold text-slate-900">Groq API</p>
            <p className="mt-1 text-xs text-slate-500">Ultra-fast generation via Llama 3 models</p>
            {activeTab === 'groq' && (
              <span className="absolute top-4 right-4 flex h-2 w-2 rounded-full bg-violet-600" />
            )}
          </button>

          {/* Ollama Tab */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('ollama');
              setTestResult(null);
            }}
            className={`relative flex flex-col items-start rounded-3xl border p-6 text-left transition duration-200 outline-none ${
              activeTab === 'ollama'
                ? 'border-violet-600 bg-violet-50/40 ring-1 ring-violet-600'
                : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
            }`}
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-200">
              <span className="text-lg font-bold">O</span>
            </div>
            <p className="mt-4 font-semibold text-slate-900">Ollama (Local)</p>
            <p className="mt-1 text-xs text-slate-500">Offline extraction on your local server</p>
            {activeTab === 'ollama' && (
              <span className="absolute top-4 right-4 flex h-2 w-2 rounded-full bg-violet-600" />
            )}
          </button>
        </div>

        {/* Dynamic Fields Section */}
        <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
              className="space-y-6"
            >
              <div className="border-b border-slate-100 pb-4">
                <h3 className="text-lg font-semibold text-slate-900">
                  {activeTab === 'gemini' && 'Gemini Configuration'}
                  {activeTab === 'groq' && 'Groq API Configuration'}
                  {activeTab === 'ollama' && 'Ollama Local Configuration'}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Settings are active only when {activeTab.toUpperCase()} is set as the active provider.
                </p>
              </div>

              {/* Gemini Provider Fields */}
              {activeTab === 'gemini' && (
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <label htmlFor="geminiApiKey" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                      <Key className="h-4 w-4 text-slate-400" /> Gemini API Key
                    </label>
                    <div className="relative">
                      <input
                        id="geminiApiKey"
                        type={showKeys.gemini ? 'text' : 'password'}
                        placeholder={settings.geminiApiKey ? '••••••••' : 'Enter your Gemini API key'}
                        value={settings.geminiApiKey}
                        onChange={(e) => handleChange('geminiApiKey', e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleToggleKey('gemini')}
                        className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                      >
                        {showKeys.gemini ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <label htmlFor="geminiModel" className="text-sm font-semibold text-slate-700">
                      Gemini Model Name
                    </label>
                    <input
                      id="geminiModel"
                      type="text"
                      placeholder="gemini-2.5-flash"
                      value={settings.geminiModel}
                      onChange={(e) => handleChange('geminiModel', e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 transition focus:border-violet-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Groq Provider Fields */}
              {activeTab === 'groq' && (
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <label htmlFor="groqApiKey" className="text-sm font-semibold text-slate-700 flex items-center gap-1.5">
                      <Key className="h-4 w-4 text-slate-400" /> Groq API Key
                    </label>
                    <div className="relative">
                      <input
                        id="groqApiKey"
                        type={showKeys.groq ? 'text' : 'password'}
                        placeholder={settings.groqApiKey ? '••••••••' : 'Enter your Groq API key'}
                        value={settings.groqApiKey}
                        onChange={(e) => handleChange('groqApiKey', e.target.value)}
                        className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 transition placeholder:text-slate-400 focus:border-violet-500 focus:bg-white focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() => handleToggleKey('groq')}
                        className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
                      >
                        {showKeys.groq ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-2">
                    <label htmlFor="groqModel" className="text-sm font-semibold text-slate-700">
                      Groq Model Name
                    </label>
                    <input
                      id="groqModel"
                      type="text"
                      placeholder="llama-3.3-70b-versatile"
                      value={settings.groqModel}
                      onChange={(e) => handleChange('groqModel', e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 transition focus:border-violet-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Ollama Provider Fields */}
              {activeTab === 'ollama' && (
                <div className="space-y-4">
                  <div className="grid gap-2">
                    <label htmlFor="ollamaUrl" className="text-sm font-semibold text-slate-700">
                      Ollama API Endpoint URL
                    </label>
                    <input
                      id="ollamaUrl"
                      type="text"
                      placeholder="http://localhost:11434"
                      value={settings.ollamaUrl}
                      onChange={(e) => handleChange('ollamaUrl', e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 transition focus:border-violet-500 focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="grid gap-2">
                    <label htmlFor="ollamaModel" className="text-sm font-semibold text-slate-700">
                      Ollama Model Name
                    </label>
                    <input
                      id="ollamaModel"
                      type="text"
                      placeholder="llama3"
                      value={settings.ollamaModel}
                      onChange={(e) => handleChange('ollamaModel', e.target.value)}
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 transition focus:border-violet-500 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>
              )}

              {/* Row Processing Batch Size */}
              <div className="border-t border-slate-100 pt-6 grid gap-2">
                <label htmlFor="batchSize" className="text-sm font-semibold text-slate-700">
                  AI Row Processing Batch Size
                </label>
                <p className="text-xs text-slate-500">
                  Number of records sent to the LLM per batch. Smaller sizes (e.g. 5) prevent response truncation and avoid API rate limits.
                </p>
                <input
                  id="batchSize"
                  type="number"
                  min={1}
                  max={100}
                  value={settings.batchSize || 5}
                  onChange={(e) => handleChange('batchSize', parseInt(e.target.value) || 5)}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-950 transition focus:border-violet-500 focus:bg-white focus:outline-none"
                />
              </div>

              {/* Live Connection Feedback */}
              {testResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className={`flex items-start gap-3 rounded-2xl p-4 border text-sm ${
                    testResult.success
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                      : 'border-rose-200 bg-rose-50 text-rose-800'
                  }`}
                >
                  {testResult.success ? (
                    <CheckCircle className="h-5 w-5 shrink-0 text-emerald-600" />
                  ) : (
                    <XCircle className="h-5 w-5 shrink-0 text-rose-600" />
                  )}
                  <div>
                    <p className="font-semibold">{testResult.success ? 'Verification Successful' : 'Verification Failed'}</p>
                    <p className="mt-1 text-xs opacity-90">{testResult.message}</p>
                  </div>
                </motion.div>
              )}

              {/* Connection Actions */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row">
                <button
                  type="button"
                  onClick={handleTestConnection}
                  disabled={testing}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 hover:text-slate-900 disabled:opacity-50"
                >
                  {testing ? (
                    <RefreshCw className="h-4 w-4 animate-spin text-slate-400" />
                  ) : (
                    <RefreshCw className="h-4 w-4" />
                  )}
                  {testing ? 'Verifying connection...' : `Test ${activeTab.toUpperCase()} Connection`}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Global Save Button */}
        <div className="flex justify-end gap-3">
          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 rounded-2xl bg-violet-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-violet-100 transition hover:bg-violet-800 disabled:opacity-60"
          >
            {saving ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Saving changes...' : 'Save Configuration'}
          </button>
        </div>
      </form>
    </div>
  );
}
