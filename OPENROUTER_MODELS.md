# OpenRouter Model Options

## Current Configuration

**Model:** `google/gemini-pro`

This is the most stable and widely available Google Gemini model on OpenRouter.

## 🔧 If Still Not Working

If you're still seeing "No endpoints found" errors, try these alternative models:

### Option 1: GPT-3.5 Turbo (Most Reliable)
```javascript
model: "openai/gpt-3.5-turbo"
```
- ✅ Always available
- ✅ Fast and reliable
- ✅ Good quality responses
- ✅ Free tier available

### Option 2: GPT-4 Turbo (Best Quality)
```javascript
model: "openai/gpt-4-turbo"
```
- ✅ Highest quality
- ⚠️ May require credits

### Option 3: Claude (Alternative)
```javascript
model: "anthropic/claude-3-haiku"
```
- ✅ Fast and efficient
- ✅ Good for study tips

### Option 4: Llama (Free)
```javascript
model: "meta-llama/llama-3-8b-instruct:free"
```
- ✅ Completely free
- ✅ Good performance

## 🛠️ How to Change the Model

1. Open: `src/screens/StudyTipsScreen.jsx`
2. Find line ~80: `model: "google/gemini-pro"`
3. Replace with one of the options above
4. Save the file
5. Refresh your browser

## 📝 Quick Change Guide

### To use GPT-3.5 Turbo (Recommended):

```javascript
// Line ~80 in StudyTipsScreen.jsx
body: JSON.stringify({
  model: "openai/gpt-3.5-turbo",  // Change this line
  messages: [{ role: "user", content: prompt }],
  temperature: 0.7,
  max_tokens: 300
})
```

### To use Claude Haiku:

```javascript
// Line ~80 in StudyTipsScreen.jsx
body: JSON.stringify({
  model: "anthropic/claude-3-haiku",  // Change this line
  messages: [{ role: "user", content: prompt }],
  temperature: 0.7,
  max_tokens: 300
})
```

## 🔍 Check Available Models

You can check which models are available with your API key at:
https://openrouter.ai/models

## 💡 Recommended: Use GPT-3.5 Turbo

If `google/gemini-pro` doesn't work, I recommend switching to `openai/gpt-3.5-turbo` because:

1. ✅ It's the most reliable model on OpenRouter
2. ✅ Always available
3. ✅ Fast responses
4. ✅ Great quality for study tips
5. ✅ Works with free tier

## 🚀 Test After Changing

After changing the model:
1. Save the file
2. Hard refresh browser: `Cmd + Shift + R`
3. Try generating a tip
4. Should work immediately!

## 📊 Model Comparison

| Model | Speed | Quality | Availability | Cost |
|-------|-------|---------|--------------|------|
| google/gemini-pro | Fast | Good | Sometimes | Free |
| openai/gpt-3.5-turbo | Very Fast | Great | Always | Free tier |
| openai/gpt-4-turbo | Medium | Excellent | Always | Paid |
| anthropic/claude-3-haiku | Fast | Great | Always | Free tier |
| meta-llama/llama-3-8b-instruct:free | Fast | Good | Always | Free |

## ✅ Current Status

- **API Key:** ✅ Configured
- **Endpoint:** ✅ OpenRouter
- **Model:** `google/gemini-pro`
- **Fallback:** Use `openai/gpt-3.5-turbo` if needed

Try refreshing your browser first. If it still doesn't work, switch to GPT-3.5 Turbo!
