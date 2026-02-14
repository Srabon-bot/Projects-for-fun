
import React, { useState } from 'react';
import { analyzeBrand } from './services/geminiService';
import { BrandAnalysis, LoadingState } from './types';
import ScoreGauge from './components/ScoreGauge';
import MetricCard from './components/MetricCard';
import { 
  ResponsiveContainer, Cell, PieChart, Pie, Tooltip
} from 'recharts';

// Specialized Icons
const SearchIcon = () => ( <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg> );
const BotIcon = () => ( <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"/></svg> );
const RecommendIcon = () => ( <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-7.714 2.143L11 21l-2.286-6.857L1 12l7.714-2.143L11 3z"/></svg> );
const AccuracyIcon = () => ( <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/></svg> );
const MapIcon = () => ( <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg> );
const ExternalLinkIcon = () => ( <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg> );
const SettingsIcon = () => ( <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"/><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/></svg> );

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState<LoadingState>(LoadingState.IDLE);
  const [data, setData] = useState<BrandAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showKeyModal, setShowKeyModal] = useState(false);
  const [tempKey, setTempKey] = useState(localStorage.getItem('BOTSIGHT_API_KEY') || '');

  const handleSaveKey = () => {
    localStorage.setItem('BOTSIGHT_API_KEY', tempKey.trim());
    setShowKeyModal(false);
    setError(null);
  };

  const handleClearKey = () => {
    localStorage.removeItem('BOTSIGHT_API_KEY');
    setTempKey('');
    setShowKeyModal(false);
    setError("API Key cleared. Please provide a new one to continue.");
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    setLoading(LoadingState.ANALYZING);
    setError(null);
    try {
      const result = await analyzeBrand(input);
      setData(result);
      setLoading(LoadingState.IDLE);
    } catch (err: any) {
      console.error("Analysis Error:", err);
      if (err.message === "API_KEY_MISSING" || err.message === "API_KEY_INVALID") {
        setShowKeyModal(true);
        setError(err.message === "API_KEY_INVALID" ? "The provided API Key is invalid or expired." : "API Key is required.");
        setLoading(LoadingState.IDLE);
      } else if (err.message?.includes("Rpc failed") || err.message?.includes("xhr")) {
        setError("Network Error: The AI service could not be reached. Please check your internet connection or try a different API Key.");
        setLoading(LoadingState.ERROR);
      } else {
        setError(`Error: ${err.message || "An unexpected error occurred during analysis."}`);
        setLoading(LoadingState.ERROR);
      }
    }
  };

  const COLORS = ['#ef4444', '#10b981', '#6366f1', '#f59e0b'];

  return (
    <div className="min-h-screen pb-20 bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">BS</div>
            <h1 className="text-lg md:text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-600 to-red-600 hidden sm:block">BotSight BD</h1>
          </div>
          
          <form onSubmit={handleSearch} className="flex-1 max-w-xl">
            <div className="relative">
              <input
                type="text"
                placeholder="Analyze brand visibility in BD..."
                className="w-full pl-10 pr-20 py-2.5 bg-slate-100 border-none rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <div className="absolute left-3.5 top-3 text-slate-400"><SearchIcon /></div>
              <button 
                type="submit" 
                disabled={loading !== LoadingState.IDLE} 
                className="absolute right-1.5 top-1.5 px-5 py-1.5 bg-emerald-600 text-white text-sm font-bold rounded-full hover:bg-emerald-700 disabled:opacity-50 transition-colors"
              >
                {loading === LoadingState.ANALYZING ? '...' : 'Scan'}
              </button>
            </div>
          </form>

          <button onClick={() => setShowKeyModal(true)} className="p-2 text-slate-400 hover:text-emerald-600 transition-colors rounded-full hover:bg-slate-100">
            <SettingsIcon />
          </button>
        </div>
      </header>

      {showKeyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl animate-in zoom-in duration-200">
            <h3 className="text-xl font-bold text-slate-800 mb-2">Service Configuration</h3>
            <p className="text-sm text-slate-500 mb-6">BotSight BD requires a Gemini API Key. Get one for free at <a href="https://aistudio.google.com/" target="_blank" className="text-emerald-600 hover:underline font-semibold">Google AI Studio</a>.</p>
            <input
              type="password"
              placeholder="Paste your API Key here..."
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500 mb-6 font-mono text-sm"
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
            />
            <div className="flex flex-col gap-2">
              <button onClick={handleSaveKey} className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20">Save Configuration</button>
              <div className="flex gap-2">
                <button onClick={() => setShowKeyModal(false)} className="flex-1 py-3 bg-slate-100 text-slate-600 font-bold rounded-xl hover:bg-slate-200 transition-colors">Cancel</button>
                <button onClick={handleClearKey} className="flex-1 py-3 bg-rose-50 text-rose-600 font-bold rounded-xl hover:bg-rose-100 transition-colors">Clear Key</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 mt-8">
        {error && (
          <div className="mb-8 p-4 bg-rose-50 border border-rose-100 text-rose-700 rounded-xl flex items-center gap-3 animate-in slide-in-from-top duration-300">
            <div className="flex-shrink-0 w-8 h-8 bg-rose-100 rounded-full flex items-center justify-center text-rose-600 font-bold">!</div>
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {loading === LoadingState.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-32 gap-6">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-slate-200 border-t-emerald-600 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center text-emerald-600">
                 <BotIcon />
              </div>
            </div>
            <div className="text-center">
              <h2 className="text-xl font-bold text-slate-800">Scoping Bangladesh Context</h2>
              <p className="text-slate-500 text-sm mt-1">Cross-referencing regional citations and sentiment...</p>
            </div>
          </div>
        )}

        {data && loading === LoadingState.IDLE && (
          <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 bg-white rounded-2xl p-8 border border-slate-200 shadow-sm flex flex-col md:flex-row items-center gap-8">
                <ScoreGauge score={data.overallScore} size={180} strokeWidth={14} label="AEO Rank" />
                <div className="flex-1 text-center md:text-left">
                  <h2 className="text-4xl font-black text-slate-800 mb-2 leading-tight tracking-tight">{data.brandName}</h2>
                  <div className="flex flex-wrap justify-center md:justify-start gap-3 items-center">
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-black rounded-full uppercase tracking-wider">Verified Scan</span>
                    {data.websiteUrl && (
                      <a 
                        href={data.websiteUrl.startsWith('http') ? data.websiteUrl : `https://${data.websiteUrl}`} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="flex items-center gap-1.5 px-4 py-1.5 bg-slate-800 hover:bg-slate-900 text-white text-xs font-bold rounded-full transition-all group"
                      >
                        Source <ExternalLinkIcon />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm flex flex-col items-center justify-center">
                <span className="text-[10px] font-black uppercase text-slate-400 mb-2 tracking-widest">Metric Distribution</span>
                <ResponsiveContainer width="100%" height={160}>
                  <PieChart>
                    <Pie 
                      data={[
                        { name: 'Citation', v: data.metrics.citation.score },
                        { name: 'Recommend', v: data.metrics.recommend.score },
                        { name: 'Accuracy', v: data.metrics.accuracy.score },
                        { name: 'Sentiment', v: data.metrics.sentiment.score },
                      ]} 
                      cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={8} dataKey="v"
                    >
                      {COLORS.map((c, i) => <Cell key={i} fill={c} stroke="none" />)}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <MetricCard metric={data.metrics.citation} icon={<BotIcon />} />
              <MetricCard metric={data.metrics.recommend} icon={<RecommendIcon />} />
              <MetricCard metric={data.metrics.accuracy} icon={<AccuracyIcon />} />
              <MetricCard metric={data.metrics.sentiment} icon={<MapIcon />} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
               <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 bg-indigo-100 text-indigo-600 rounded-lg flex items-center justify-center text-lg">💡</span>
                    AI Engine Insights
                  </h3>
                  <div className="space-y-4">
                    {data.insights.map((insight, i) => (
                      <div key={i} className="flex gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                        <div className="text-emerald-500 font-bold">0{i+1}</div>
                        <p className="text-sm text-slate-600 leading-relaxed font-medium">{insight}</p>
                      </div>
                    ))}
                  </div>
               </div>

               <div className="bg-white rounded-2xl p-8 border border-slate-200 shadow-sm">
                  <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                    <span className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-lg flex items-center justify-center text-lg">📈</span>
                    Growth Roadmap
                  </h3>
                  <div className="space-y-4">
                    {data.recommendations.map((rec, i) => (
                      <div key={i} className="group p-5 bg-white border border-slate-200 rounded-xl hover:border-emerald-500 transition-all cursor-default">
                        <div className="flex justify-between items-start mb-2">
                          <h4 className="font-bold text-slate-800 group-hover:text-emerald-600 transition-colors">{rec.title}</h4>
                          <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase tracking-widest ${
                            rec.impact === 'High' ? 'bg-red-100 text-red-600' : 'bg-amber-100 text-amber-600'
                          }`}>
                            {rec.impact} Impact
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 mb-3">{rec.action}</p>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400">
                           Difficulty: <span className="text-slate-600 uppercase">{rec.difficulty}</span>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          </div>
        )}
        
        {!data && loading === LoadingState.IDLE && (
          <div className="max-w-2xl mx-auto text-center py-20 px-4">
            <div className="w-20 h-20 bg-emerald-50 rounded-3xl flex items-center justify-center text-emerald-600 mx-auto mb-6">
              <MapIcon />
            </div>
            <h2 className="text-2xl font-black text-slate-800 mb-4 tracking-tight">AI Visibility Audit for Bangladesh</h2>
            <p className="text-slate-500 leading-relaxed mb-8">
              Analyze how LLMs like Gemini, GPT-4, and Claude perceive your brand in the BD market. 
              Track citations, recommendation rankings, and sentiment to dominate the next era of search.
            </p>
            <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
               <div className="p-4 bg-white rounded-2xl border border-slate-200 text-center">
                  <div className="text-xl font-black text-slate-800">10k+</div>
                  <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">BD Points</div>
               </div>
               <div className="p-4 bg-white rounded-2xl border border-slate-200 text-center">
                  <div className="text-xl font-black text-slate-800">4.0</div>
                  <div className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Inference Gen</div>
               </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
