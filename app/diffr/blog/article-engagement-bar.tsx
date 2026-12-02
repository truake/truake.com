'use client'

import { useCallback, useEffect, useMemo, useRef, useState } from 'react'

interface GooglePreferredSourceButtonProps {
  domain?: string
}

/**
 * Pill button linking to Google Search's Preferred Sources opt-in page
 * (https://google.com/preferences/source?q=<domain>).
 */
export function GooglePreferredSourceButton({ domain = 'truake.com' }: GooglePreferredSourceButtonProps) {
  const href = `https://google.com/preferences/source?q=${encodeURIComponent(domain)}`
  return (
    <div style={{ marginTop: '16px' }}>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '8px',
          padding: '7px 14px',
          borderRadius: '100px',
          background: 'rgba(255,255,255,0.85)',
          border: '1px solid rgba(42,38,32,0.16)',
          color: '#2A2620',
          fontSize: '11px',
          fontWeight: 700,
          letterSpacing: '0.04em',
          textDecoration: 'none',
          transition: 'border-color 0.15s ease, background 0.15s ease',
        }}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
          <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
          <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
          <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
          <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
        </svg>
        <span>ADD US AS A GOOGLE PREFERRED SOURCE</span>
      </a>
    </div>
  )
}

interface ArticleAudioAndShareProps {
  title: string
  description: string
  htmlContent: string
  url: string
  imageUrl?: string | null
}

const SPEEDS = [1, 1.25, 1.5, 2] as const

function htmlToChunks(title: string, description: string, html: string): string[] {
  const plain = html
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<\/(p|li|h1|h2|h3|h4|div|tr|blockquote)>/gi, '. ')
    .replace(/<br\s*\/?>/gi, '. ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&mdash;/g, ' — ')
    .replace(/&ndash;/g, ' – ')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  const fullText = [title, description, plain].filter(Boolean).join('. ')
  const rawSentences = fullText.split(/(?<=[.!?])\s+/)
  const chunks: string[] = []
  let buf = ''
  for (const s of rawSentences) {
    const clean = s.trim()
    if (!clean) continue
    if (buf.length + clean.length + 1 <= 200) {
      buf = buf ? `${buf} ${clean}` : clean
    } else {
      if (buf) chunks.push(buf)
      buf = clean
    }
  }
  if (buf) chunks.push(buf)
  return chunks
}

function formatTime(seconds: number): string {
  const s = Math.max(0, Math.round(seconds))
  const m = Math.floor(s / 60)
  const r = s % 60
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`
}

/**
 * Real-time browser TTS player ("Listen to this article") + multi-platform
 * social share bar rendered directly beneath the article cover image.
 */
export function ArticleAudioAndShare({
  title,
  description,
  htmlContent,
  url,
  imageUrl,
}: ArticleAudioAndShareProps) {
  const chunks = useMemo(
    () => htmlToChunks(title, description, htmlContent),
    [title, description, htmlContent],
  )
  const totalWords = useMemo(
    () => chunks.join(' ').split(/\s+/).filter(Boolean).length,
    [chunks],
  )
  const totalSeconds = Math.max(20, Math.round((totalWords / 160) * 60))
  const minListen = Math.max(1, Math.round(totalSeconds / 60))

  const [supported, setSupported] = useState(true)
  const [isPlaying, setIsPlaying] = useState(false)
  const [chunkIndex, setChunkIndex] = useState(0)
  const [speedIdx, setSpeedIdx] = useState(0)
  const [copied, setCopied] = useState(false)

  const playingRef = useRef(false)
  const indexRef = useRef(0)
  const speedRef = useRef<number>(1)

  const speed = SPEEDS[speedIdx]
  speedRef.current = speed

  useEffect(() => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setSupported(false)
    }
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel()
      }
      playingRef.current = false
    }
  }, [])

  const pickVoice = useCallback((): SpeechSynthesisVoice | null => {
    const voices = window.speechSynthesis.getVoices()
    if (!voices.length) return null
    return (
      voices.find((v) => v.lang.startsWith('en') && /natural|samantha|daniel|google us/i.test(v.name)) ||
      voices.find((v) => v.lang.startsWith('en')) ||
      voices[0]
    )
  }, [])

  const speakFrom = useCallback(
    (idx: number, rate: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) return
      window.speechSynthesis.cancel()
      if (idx >= chunks.length) {
        playingRef.current = false
        setIsPlaying(false)
        setChunkIndex(0)
        indexRef.current = 0
        return
      }
      playingRef.current = true
      indexRef.current = idx
      setChunkIndex(idx)
      setIsPlaying(true)

      const utt = new SpeechSynthesisUtterance(chunks[idx])
      utt.rate = rate
      const voice = pickVoice()
      if (voice) utt.voice = voice
      utt.onend = () => {
        if (!playingRef.current) return
        speakFrom(idx + 1, speedRef.current)
      }
      utt.onerror = () => {
        playingRef.current = false
        setIsPlaying(false)
      }
      window.speechSynthesis.speak(utt)
    },
    [chunks, pickVoice],
  )

  const togglePlay = () => {
    if (!supported) return
    if (isPlaying) {
      playingRef.current = false
      window.speechSynthesis.cancel()
      setIsPlaying(false)
    } else {
      speakFrom(indexRef.current, speed)
    }
  }

  const jumpChunks = (delta: number) => {
    if (!supported) return
    const next = Math.max(0, Math.min(chunks.length - 1, indexRef.current + delta))
    indexRef.current = next
    setChunkIndex(next)
    if (isPlaying) {
      speakFrom(next, speed)
    }
  }

  const cycleSpeed = () => {
    const nextIdx = (speedIdx + 1) % SPEEDS.length
    setSpeedIdx(nextIdx)
    const nextRate = SPEEDS[nextIdx]
    speedRef.current = nextRate
    if (isPlaying) {
      speakFrom(indexRef.current, nextRate)
    }
  }

  const progress = chunks.length > 0 ? chunkIndex / chunks.length : 0
  const elapsedSeconds = Math.round(progress * totalSeconds)

  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)
  const encodedMedia = encodeURIComponent(imageUrl || 'https://truake.com/diffr-og.png')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      // ignore clipboard restrictions
    }
  }

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({ title, text: description, url })
        return
      } catch {
        // user cancelled or unsupported
      }
    }
    handleCopy()
  }

  return (
    <div style={{ marginTop: '24px' }}>
      {/* Listen to this article */}
      <div
        style={{
          background: 'rgba(255,255,255,0.65)',
          borderTop: '1px solid rgba(42,38,32,0.12)',
          borderBottom: '1px solid rgba(42,38,32,0.12)',
          padding: '16px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: '14px',
        }}
      >
        <button
          type="button"
          onClick={togglePlay}
          disabled={!supported}
          aria-label={isPlaying ? 'Pause article audio' : 'Listen to this article'}
          style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            border: '2px solid #2A2620',
            background: isPlaying ? '#2A2620' : '#FFFFFF',
            color: isPlaying ? '#FAF7F2' : '#2A2620',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: supported ? 'pointer' : 'not-allowed',
            flexShrink: 0,
            opacity: supported ? 1 : 0.45,
          }}
        >
          {isPlaying ? (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
              <rect x="2" y="1" width="3.5" height="12" rx="1" />
              <rect x="8.5" y="1" width="3.5" height="12" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" style={{ marginLeft: '2px' }} aria-hidden="true">
              <path d="M2.5 1.5l10 5.5-10 5.5V1.5z" />
            </svg>
          )}
        </button>

        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px', flexWrap: 'wrap' }}>
            <div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: '#2A2620', lineHeight: 1.3 }}>
                Listen to this article
              </div>
              <div style={{ fontSize: '11px', color: 'rgba(42,38,32,0.58)', marginTop: '2px' }}>
                {supported ? `${minListen} min listen` : 'Audio unavailable in this browser'}
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button
                type="button"
                onClick={() => jumpChunks(-1)}
                disabled={!supported}
                title="Back 10 seconds"
                aria-label="Back 10 seconds"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(42,38,32,0.16)',
                  borderRadius: '100px',
                  padding: '3px 8px',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'rgba(42,38,32,0.75)',
                  cursor: supported ? 'pointer' : 'not-allowed',
                }}
              >
                ↺ 10s
              </button>
              <button
                type="button"
                onClick={() => jumpChunks(1)}
                disabled={!supported}
                title="Forward 10 seconds"
                aria-label="Forward 10 seconds"
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(42,38,32,0.16)',
                  borderRadius: '100px',
                  padding: '3px 8px',
                  fontSize: '11px',
                  fontWeight: 600,
                  color: 'rgba(42,38,32,0.75)',
                  cursor: supported ? 'pointer' : 'not-allowed',
                }}
              >
                10s ↻
              </button>
              <button
                type="button"
                onClick={cycleSpeed}
                disabled={!supported}
                aria-label="Playback speed"
                style={{
                  background: 'rgba(42,38,32,0.08)',
                  border: 'none',
                  borderRadius: '100px',
                  padding: '4px 9px',
                  fontSize: '11px',
                  fontWeight: 700,
                  color: '#2A2620',
                  cursor: supported ? 'pointer' : 'not-allowed',
                }}
              >
                {speed.toFixed(speed % 1 === 0 ? 1 : 2).replace(/\.00$/, '.0')}x
              </button>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '10px' }}>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: '11px', fontVariantNumeric: 'tabular-nums', color: 'rgba(42,38,32,0.55)' }}>
              {formatTime(elapsedSeconds)}
            </span>
            <div style={{ flex: 1, height: '4px', borderRadius: '2px', background: 'rgba(42,38,32,0.12)', overflow: 'hidden' }}>
              <div
                style={{
                  width: `${Math.min(100, Math.round(progress * 100))}%`,
                  height: '100%',
                  background: '#1B8BF5',
                  transition: 'width 0.25s ease',
                }}
              />
            </div>
            <span style={{ fontFamily: "var(--font-mono), monospace", fontSize: '11px', fontVariantNumeric: 'tabular-nums', color: 'rgba(42,38,32,0.55)' }}>
              {formatTime(totalSeconds)}
            </span>
          </div>
        </div>
      </div>

      {/* Social Share Bar */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '18px',
          paddingTop: '16px',
          flexWrap: 'wrap',
        }}
      >
        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          title="Share on X"
          style={{ color: '#2A2620', display: 'inline-flex', padding: '6px' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
        </a>

        <a
          href={`https://www.threads.net/intent/post?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Threads"
          title="Share on Threads"
          style={{ color: '#2A2620', display: 'inline-flex', padding: '6px' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32l-1.757-1.182c.98-1.454 2.513-2.259 4.478-2.259h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />
          </svg>
        </a>

        <a
          href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Facebook"
          title="Share on Facebook"
          style={{ color: '#2A2620', display: 'inline-flex', padding: '6px' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
          </svg>
        </a>

        <a
          href={`https://pinterest.com/pin/create/button/?url=${encodedUrl}&media=${encodedMedia}&description=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Pinterest"
          title="Share on Pinterest"
          style={{ color: '#2A2620', display: 'inline-flex', padding: '6px' }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026L12.017 0z" />
          </svg>
        </a>

        <a
          href={`https://www.reddit.com/submit?url=${encodedUrl}&title=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on Reddit"
          title="Share on Reddit"
          style={{ color: '#2A2620', display: 'inline-flex', padding: '6px' }}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z" />
          </svg>
        </a>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy article link"
          title="Copy link"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#2A2620',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            padding: '6px',
            cursor: 'pointer',
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          {copied && <span style={{ color: '#1B8BF5' }}>Copied</span>}
        </button>

        <button
          type="button"
          onClick={handleNativeShare}
          aria-label="More share options"
          title="More share options"
          style={{
            background: 'transparent',
            border: 'none',
            color: '#2A2620',
            display: 'inline-flex',
            padding: '6px',
            cursor: 'pointer',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9" />
            <circle cx="8.5" cy="12" r="1" fill="currentColor" />
            <circle cx="12" cy="12" r="1" fill="currentColor" />
            <circle cx="15.5" cy="12" r="1" fill="currentColor" />
          </svg>
        </button>
      </div>
    </div>
  )
}
