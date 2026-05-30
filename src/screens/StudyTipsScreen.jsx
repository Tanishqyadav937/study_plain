import { useState, useEffect } from 'react'
import { ArrowLeft, Sparkles, Copy, Loader2, Send } from 'lucide-react'

const OPENROUTER_API_KEY = import.meta.env.VITE_GEMINI_API_KEY

function StudyTipsScreen({ navigate, tasks, sessions }) {
  const [inputText, setInputText] = useState('')
  const [currentTip, setCurrentTip] = useState('')
  const [displayedTip, setDisplayedTip] = useState('')
  const [savedTips, setSavedTips] = useState(() => {
    const saved = localStorage.getItem('studyflow-tips')
    return saved ? JSON.parse(saved) : []
  })
  const [loading, setLoading] = useState(false)
  const [streaming, setStreaming] = useState(false)

  useEffect(() => {
    localStorage.setItem('studyflow-tips', JSON.stringify(savedTips))
  }, [savedTips])

  useEffect(() => {
    if (streaming && currentTip) {
      let index = 0
      const words = currentTip.split(' ')
      setDisplayedTip('')
      const interval = setInterval(() => {
        if (index < words.length) {
          setDisplayedTip(prev => prev + (prev ? ' ' : '') + words[index])
          index++
        } else {
          setStreaming(false)
          clearInterval(interval)
        }
      }, 50)
      return () => clearInterval(interval)
    }
  }, [streaming, currentTip])

  const generateTip = async () => {
    if (!inputText.trim()) return
    setLoading(true)
    setCurrentTip('')
    setDisplayedTip('')
    const pendingTasks = tasks.filter(t => !t.done)
    const totalTasks = tasks.length
    const doneTasks = tasks.filter(t => t.done).length
    const progressPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0
    try {
      const prompt = `You are a helpful student study coach inside a study planner app called StudyFlow.
The student has asked: "${inputText}"
Here is their current context:
- Pending tasks: ${pendingTasks.map(t => t.subject + ': ' + t.name).join(', ') || 'none'}
- Completion: ${progressPercent}%
- Focus sessions done: ${sessions}
Answer their question in a helpful, friendly, and encouraging way. Keep it concise (3-5 sentences).`

      const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": window.location.origin,
          "X-Title": "StudyFlow"
        },
        body: JSON.stringify({
          model: "google/gemini-2.0-flash-001",
          messages: [{ role: "user", content: prompt }],
          temperature: 0.7,
          max_tokens: 400
        })
      })
      const data = await response.json()
      if (data.choices && data.choices[0] && data.choices[0].message) {
        setCurrentTip(data.choices[0].message.content)
        setStreaming(true)
      } else if (data.error) {
        throw new Error(data.error.message || 'API Error')
      } else {
        throw new Error('Invalid response from API')
      }
    } catch (error) {
      setDisplayedTip(`Sorry, couldn't get a response. Error: ${error.message}`)
    } finally {
      setLoading(false)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      generateTip()
    }
  }

  const saveTip = () => {
    if (currentTip) {
      const newTip = {
        id: Date.now(),
        question: inputText,
        text: currentTip,
        timestamp: new Date().toLocaleString()
      }
      setSavedTips([newTip, ...savedTips].slice(0, 5))
    }
  }

  const copyTip = (text) => {
    navigator.clipboard.writeText(text)
  }

  const suggestions = [
    'How do I stay focused while studying?',
    'I have an exam tomorrow, help!',
    'Best way to memorise formulas?',
    'How to stop procrastinating?',
  ]

  return (
    <div className="min-h-screen p-6 md:p-8 fade-in">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => navigate('home')}
          className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-6"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Home
        </button>
        <h1 className="text-4xl md:text-5xl font-bold mb-2 bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
          Study Tips AI
        </h1>
        <p className="text-gray-400 mb-8">Powered by Gemini 2.0 Flash — ask me anything</p>
        <div className="glass-card rounded-3xl p-4 mb-4">
          <div className="flex items-end gap-3">
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask anything... e.g. How do I stay focused during long study sessions?"
              rows={2}
              className="flex-1 bg-transparent text-white placeholder-gray-500 resize-none outline-none text-base leading-relaxed"
            />
            <button
              onClick={generateTip}
              disabled={loading || streaming || !inputText.trim()}
              className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-r from-purple-500 to-blue-500 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:scale-105 transition-transform"
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            </button>
          </div>
        </div>
        {!displayedTip && (
          <div className="flex flex-wrap gap-2 mb-6">
            {suggestions.map((s) => (
              <button
                key={s}
                onClick={() => setInputText(s)}
                className="px-4 py-2 rounded-full bg-[#1a1a2e] hover:bg-[#252540] text-gray-400 hover:text-white text-sm transition-all border border-white/10"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        {displayedTip && (
          <div className="glass-card rounded-3xl p-6 md:p-8 mb-6">
            <div className="flex items-start gap-3 mb-4">
              <Sparkles className="w-6 h-6 text-purple-500 flex-shrink-0 mt-1" />
              <p className="text-lg leading-relaxed">{displayedTip}
                {streaming && <span className="inline-block w-2 h-5 bg-purple-400 ml-1 animate-pulse rounded-sm" />}
              </p>
            </div>
            {!streaming && (
              <div className="flex gap-3">
                <button onClick={saveTip} className="px-6 py-3 rounded-full bg-[#1a1a2e] hover:bg-[#252540] transition-colors font-semibold text-sm">Save</button>
                <button onClick={() => copyTip(currentTip)} className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#1a1a2e] hover:bg-[#252540] transition-colors font-semibold text-sm"><Copy className="w-4 h-4" />Copy</button>
                <button onClick={() => { setDisplayedTip(''); setCurrentTip(''); setInputText('') }} className="px-6 py-3 rounded-full bg-[#1a1a2e] hover:bg-[#252540] transition-colors font-semibold text-sm">Clear</button>
              </div>
            )}
          </div>
        )}
        {savedTips.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-4">Saved Tips</h2>
            <div className="space-y-4">
              {savedTips.map(tip => (
                <div key={tip.id} className="glass-card rounded-3xl p-6">
                  {tip.question && <p className="text-sm text-purple-400 mb-1 font-medium">"{tip.question}"</p>}
                  <p className="text-sm text-gray-400 mb-2">{tip.timestamp}</p>
                  <p className="mb-4">{tip.text}</p>
                  <button onClick={() => copyTip(tip.text)} className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a2e] hover:bg-[#252540] transition-colors text-sm font-semibold">
                    <Copy className="w-4 h-4" />Copy
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default StudyTipsScreen
