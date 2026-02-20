import { useState, useRef, useEffect } from 'react'
import { Bot } from 'lucide-react'

const BOT_NAME = 'KI-Assistent'

const WELCOME = 'Hey! Ich bin dein KI-Assistent von AI BUSINESS SECRETS. Frag mich zu Themen & Fokus – oder lass uns Tic-Tac-Toe spielen. Wenn du gewinnst, gibt\'s ein kostenloses Geschenk von mir!'

const PLACEHOLDER_ANSWERS = [
  'Wir fokussieren uns auf KI als Business-Multiplikator: Sales, Marketing, Prozesse und Monetarisierung. Schau gern unter Themen & Fokus vorbei.',
  'Du kannst dich über den Newsletter anmelden – so bleibst du auf dem Laufenden. Einfach unten „Newsletter anmelden“ klicken.',
  'Bei konkreten Fragen schreib uns gerne an mail@business-secrets.ai – wir melden uns schnell.',
]

const GIFT_MESSAGE = 'Du hast gewonnen! 🎁 Dein Geschenk: Schreib uns an mail@business-secrets.ai mit dem Betreff „Tic-Tac-Toe Gewinner“ – da liegt was Exklusives für dich bereit!'

const GIFT_SCHADE = 'Okay, das war schade ...'

const GIFT_FRAGE = 'Ich schaue trotzdem mal, ob ich was für dich hab. Damit ich weiß, was zu deinem Thema passen könnte: Wofür könntest du es gebrauchen? Was sind gerade deine KI-Themen?'

const BERUF_OPTIONS = [
  { value: 'selbststaendig', label: 'Selbstständig' },
  { value: 'angestellter', label: 'Angestellter' },
  { value: 'geschaeftsfuehrer', label: 'Geschäftsführer' },
  { value: 'sonstiges', label: 'Sonstiges' },
]

const GIFT_FORM_WEBHOOK_URL = 'https://n8n.srv999320.hstgr.cloud/webhook/2961b069-68ef-44d2-ab70-9e01d1a8599c'

const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6],
]

const BOT_COMMENTS_USER_MOVE = [
  'Hmm, interessant …',
  'Stark! Aber ich habe auch was vor.',
  'Okay, ich muss mich konzentrieren.',
  'Guter Zug – ich schau mal.',
  'Noted. Jetzt bin ich dran!',
]

const BOT_COMMENTS_BOT_MOVE = [
  'Mein Zug! *setzt O*',
  'Da! Was sagst du jetzt?',
  'Die Ecke war noch frei – nutze ich gern.',
  'Mitte ist immer gut!',
  'So, und jetzt? 😏',
  'Bin gespannt, ob du das siehst …',
]

const BOT_COMMENTS_BOT_WINS = [
  'Haha, ich gewinne! Nächstes Mal vielleicht. 😄',
  'Das war knapp – für dich. GG!',
  'KI 1, Mensch 0. Spaß hat’s trotzdem gemacht!',
]

const BOT_COMMENTS_DRAW = [
  'Unentschieden! Du bist zäh. Noch eine Runde?',
  'Patt! Respekt. Gleich nochmal?',
]

function checkWinner(board) {
  for (const [a, b, c] of WIN_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) return board[a]
  }
  return null
}

/** Linie mit genau 2× player und 1 leer → Index des leeren Felds. */
function findTwoInARow(board, player) {
  for (const [a, b, c] of WIN_LINES) {
    const count = [board[a], board[b], board[c]].filter((v) => v === player).length
    const empty = [a, b, c].find((i) => !board[i])
    if (count === 2 && empty !== undefined) return empty
  }
  return null
}

/** Strategie: Gewinnen > Blockieren > Mitte > Gegenecke bei User-Ecke > Ecken > Kanten; Fork (2 Gegenecken) → Kante. */
function getBestMove(board) {
  const free = (i) => !board[i]
  const winMove = findTwoInARow(board, 'O')
  if (winMove !== null) return winMove
  const blockMove = findTwoInARow(board, 'X')
  if (blockMove !== null) return blockMove
  if (free(4)) return 4
  if ((board[0] === 'X' && board[8] === 'X') || (board[2] === 'X' && board[6] === 'X')) {
    const edges = [1, 3, 5, 7].filter(free)
    if (edges.length) return edges[Math.floor(Math.random() * edges.length)]
  }
  const corners = [0, 2, 6, 8]
  const userCorners = corners.filter((i) => board[i] === 'X')
  if (userCorners.length === 1) {
    const opposite = { 0: 8, 2: 6, 6: 2, 8: 0 }[userCorners[0]]
    if (free(opposite)) return opposite
  }
  const freeCorners = corners.filter(free)
  if (freeCorners.length) return freeCorners[Math.floor(Math.random() * freeCorners.length)]
  const freeEdges = [1, 3, 5, 7].filter(free)
  if (freeEdges.length) return freeEdges[Math.floor(Math.random() * freeEdges.length)]
  return board.findIndex((c) => !c)
}

function getBotReply(userText, gameActive) {
  const t = userText.toLowerCase()
  if (!gameActive && (t.includes('tic') || t.includes('tac') || t.includes('toe') || t.includes('tictactoe') || t.includes('spiel') && (t.includes('lass') || t.includes('spielen')))) {
    return null
  }
  if (t.includes('newsletter') || t.includes('anmelden')) return PLACEHOLDER_ANSWERS[1]
  if (t.includes('kontakt') || t.includes('mail') || t.includes('email')) return PLACEHOLDER_ANSWERS[2]
  return PLACEHOLDER_ANSWERS[0]
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

export default function ChatBot() {
  const [open, setOpen] = useState(false)
  const [unreadCount, setUnreadCount] = useState(0)
  const [messages, setMessages] = useState([
    { id: 'welcome', role: 'bot', text: WELCOME, time: new Date() },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [gameBoard, setGameBoard] = useState(Array(9).fill(null))
  const [gameTurn, setGameTurn] = useState(null)
  const [gameOver, setGameOver] = useState(null)
  const [giftFormStep, setGiftFormStep] = useState(null)
  const [giftFormData, setGiftFormData] = useState({ themen: null, beruf: null, vorname: null, email: null })
  const listRef = useRef(null)
  const pingSentRef = useRef(false)

  const gameActive = gameTurn !== null && !gameOver

  useEffect(() => {
    if (listRef.current) listRef.current.scrollTop = listRef.current.scrollHeight
  }, [messages, typing, gameBoard])

  useEffect(() => {
    const t = setTimeout(() => {
      if (pingSentRef.current) return
      pingSentRef.current = true
      setUnreadCount(1)
    }, 10000)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    if (open) setUnreadCount(0)
  }, [open])

  const addBotMessage = (text) => {
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'bot', text, time: new Date() }])
  }

  const startGame = () => {
    setGameBoard(Array(9).fill(null))
    setGameTurn('user')
    setGameOver(null)
    addBotMessage('Los geht\'s! Du bist X, ich bin O. Klick auf ein freies Feld – du ziehst zuerst.')
  }

  const botMove = (board) => {
    const move = getBestMove(board)
    if (move < 0) return board
    const next = [...board]
    next[move] = 'O'
    return next
  }

  const handleCellClick = (index) => {
    if (gameOver || gameTurn !== 'user' || gameBoard[index]) return
    const next = [...gameBoard]
    next[index] = 'X'
    setGameBoard(next)

    const winner = checkWinner(next)
    if (winner === 'X') {
      setGameOver('user')
      setGameTurn(null)
      setMessages([{ type: 'gameBlock', id: crypto.randomUUID(), board: next, gameOver: 'user' }])
      addBotMessage(GIFT_MESSAGE)
      return
    }

    const full = next.every(Boolean)
    if (full) {
      setGameOver('draw')
      setGameTurn(null)
      setMessages([{ type: 'gameBlock', id: crypto.randomUUID(), board: next, gameOver: 'draw' }])
      setTyping(true)
      const t1 = 1000 + Math.random() * 1000
      setTimeout(() => {
        addBotMessage(GIFT_SCHADE)
        setTyping(false)
        const t2 = 1000 + Math.random() * 1000
        setTimeout(() => {
          setTyping(true)
          const t3 = 1000 + Math.random() * 1000
          setTimeout(() => {
            addBotMessage(GIFT_FRAGE)
            setTyping(false)
            setGiftFormStep('themen')
          }, t3)
        }, t2)
      }, t1)
      return
    }

    setGameTurn('bot')
    addBotMessage(pick(BOT_COMMENTS_USER_MOVE))

    setTimeout(() => {
      const afterBot = botMove(next)
      setGameBoard(afterBot)
      addBotMessage(pick(BOT_COMMENTS_BOT_MOVE))

      const botWins = checkWinner(afterBot)
      if (botWins === 'O') {
        setGameOver('bot')
        setGameTurn(null)
        setMessages([{ type: 'gameBlock', id: crypto.randomUUID(), board: afterBot, gameOver: 'bot' }])
        setTyping(true)
        const t1 = 1000 + Math.random() * 1000
        setTimeout(() => {
          addBotMessage(GIFT_SCHADE)
          setTyping(false)
          const t2 = 1000 + Math.random() * 1000
          setTimeout(() => {
            setTyping(true)
            const t3 = 1000 + Math.random() * 1000
            setTimeout(() => {
              addBotMessage(GIFT_FRAGE)
              setTyping(false)
              setGiftFormStep('themen')
            }, t3)
          }, t2)
        }, t1)
        return
      }

      const stillFull = afterBot.every(Boolean)
      if (stillFull) {
        setGameOver('draw')
        setGameTurn(null)
        setMessages([{ type: 'gameBlock', id: crypto.randomUUID(), board: afterBot, gameOver: 'draw' }])
        setTyping(true)
        const t1 = 1000 + Math.random() * 1000
        setTimeout(() => {
          addBotMessage(GIFT_SCHADE)
          setTyping(false)
          const t2 = 1000 + Math.random() * 1000
          setTimeout(() => {
            setTyping(true)
            const t3 = 1000 + Math.random() * 1000
            setTimeout(() => {
              addBotMessage(GIFT_FRAGE)
              setTyping(false)
              setGiftFormStep('themen')
            }, t3)
          }, t2)
        }, t1)
        return
      }

      setGameTurn('user')
    }, 700)
  }

  const submitGiftFormToN8n = async (payload) => {
    const res = await fetch(GIFT_FORM_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error('Webhook fehlgeschlagen')
  }

  const handleGiftFormSubmit = (e) => {
    e.preventDefault()
    const vorname = (giftFormData.vorname ?? '').trim()
    const email = (giftFormData.email ?? '').trim()
    if (!vorname) {
      addBotMessage('Bitte gib deinen Vornamen ein.')
      return
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      addBotMessage('Bitte gib eine gültige E-Mail-Adresse ein.')
      return
    }
    setTyping(true)
    const payload = {
      source: 'tic_tac_toe_gift',
      themen: giftFormData.themen,
      beruf: giftFormData.beruf,
      vorname,
      email,
    }
    submitGiftFormToN8n(payload)
      .then(() => {
        const delay = 2000 + Math.random() * 1000
        setTimeout(() => {
          addBotMessage('Alles klar, dann hab ich dir trotzdem mal was rausgeschickt 👍')
          setGiftFormStep('done')
          setTyping(false)
        }, delay)
      })
      .catch(() => {
        addBotMessage('Da ist etwas schiefgelaufen. Schreib uns bitte direkt an mail@business-secrets.ai mit dem Betreff „Tic-Tac-Toe Geschenk“.')
        setGiftFormStep('done')
        setTyping(false)
      })
  }

  const send = () => {
    const text = input.trim()
    if (!text) return

    if (giftFormStep === 'themen') {
      setInput('')
      setGiftFormData((d) => ({ ...d, themen: text }))
      setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'user', text, time: new Date() }])
      setTyping(true)
      const delay = 1000 + Math.random() * 1000
      setTimeout(() => {
        setGiftFormStep('beruf')
        setTyping(false)
      }, delay)
      return
    }

    if (giftFormStep === 'beruf') {
      addBotMessage('Bitte wähle eine der Optionen oben aus.')
      return
    }

    if (giftFormStep === 'vorname') {
      return
    }

    setInput('')
    setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'user', text, time: new Date() }])

    const t = text.toLowerCase()
    const wantsGame = (t.includes('tic') && (t.includes('tac') || t.includes('toe'))) || t.includes('tictactoe') || (t.includes('spiel') && (t.includes('lass') || t.includes('spielen')))
    if (wantsGame && !gameActive) {
      setTyping(true)
      setTimeout(() => {
        addBotMessage('Klar, lass uns Tic-Tac-Toe spielen! Wenn du gewinnst, wartet ein Geschenk auf dich.')
        startGame()
        setTyping(false)
      }, 500)
      return
    }

    setTyping(true)
    setTimeout(() => {
      const reply = getBotReply(text, gameActive)
      setMessages((m) => [
        ...m,
        { id: crypto.randomUUID(), role: 'bot', text: reply ?? 'Sag einfach „Lass uns Tic-Tac-Toe spielen“ – dann geht\'s los! Wenn du gewinnst, gibt\'s ein Geschenk.', time: new Date() },
      ])
      setTyping(false)
    }, 600 + Math.random() * 400)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      send()
    }
  }

  return (
    <>
      {/* Chat-Fenster */}
      <div
        className={`fixed bottom-6 right-6 z-[90] w-[calc(100vw-3rem)] max-w-[420px] overflow-hidden rounded-3xl bg-white shadow-[0_25px_80px_-12px_rgba(9,33,139,0.25),0_0_0_1px_rgba(0,0,0,0.04)] transition-all duration-300 ease-out md:bottom-8 md:right-8 ${
          open
            ? 'pointer-events-auto translate-y-0 opacity-100 scale-100'
            : 'pointer-events-none translate-y-4 opacity-0 scale-95'
        }`}
        style={{ height: '520px' }}
        aria-hidden={!open}
        role="dialog"
        aria-label="Chat mit KI-Assistent"
      >
        {/* Header */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#09218b] via-[#0d2aa3] to-[#5170ff] px-5 pt-5 pb-6">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(255,255,255,0.12),transparent)]" />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm border border-white/20 text-white">
                <Bot className="h-6 w-6" strokeWidth={1.75} />
              </div>
              <div>
                <h3 className="font-bold text-white tracking-tight">KI-Assistent</h3>
                <p className="text-xs text-white/70">AI BUSINESS SECRETS · Immer für dich da</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Chat schließen"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision"><path d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>
        </div>

        {/* Nachrichten + Tic-Tac-Toe */}
        <div
          ref={listRef}
          className="flex-1 overflow-y-auto bg-neutral-50/60 px-4 py-4"
          style={{ height: 'calc(520px - 88px - 76px)' }}
        >
          <div className="space-y-4">
            {/* Chat-Verlauf: Nachrichten + eingefügte Spiel-Blöcke an fester Position */}
            {messages.map((msg) => {
              if (msg.type === 'gameBlock') {
                const board = msg.board ?? []
                const over = msg.gameOver ?? null
                return (
                  <div key={msg.id} className="flex gap-3">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#5170ff] to-[#09218b] text-white shadow-lg shadow-[#5170ff]/25">
                      <Bot className="h-4 w-4" strokeWidth={1.75} />
                    </div>
                    <div className="rounded-2xl rounded-tl-md bg-white p-3 shadow-sm border border-neutral-100">
                      <p className="text-xs font-semibold text-neutral-500 mb-2 uppercase tracking-wider">
                        {over === 'user' ? 'Du hast gewonnen!' : over === 'bot' ? 'Ich habe gewonnen!' : over === 'draw' ? 'Unentschieden' : 'Du (X) vs KI (O)'}
                      </p>
                      <div className="grid grid-cols-3 gap-1.5 w-[140px]">
                        {board.map((cell, i) => (
                          <div
                            key={i}
                            className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-lg font-bold"
                          >
                            {cell === 'X' && <span className="text-[#09218b]">×</span>}
                            {cell === 'O' && <span className="text-[#5170ff]">○</span>}
                          </div>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setGameBoard(Array(9).fill(null))
                          setGameTurn('user')
                          setGameOver(null)
                          setGiftFormStep(null)
                          setGiftFormData({ themen: null, beruf: null, vorname: null, email: null })
                          addBotMessage('Noch eine Runde? Du bist X!')
                        }}
                        className="mt-2 w-full rounded-lg bg-[#5170ff]/10 py-2 text-xs font-semibold text-[#5170ff] hover:bg-[#5170ff]/20 transition-colors"
                      >
                        Nochmal spielen
                      </button>
                    </div>
                  </div>
                )
              }
              return msg.role === 'bot' ? (
                <div key={msg.id} className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#5170ff] to-[#09218b] text-white shadow-lg shadow-[#5170ff]/25">
                    <Bot className="h-4 w-4" strokeWidth={1.75} />
                  </div>
                  <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-sm border border-neutral-100/80 chat-message text-neutral-700">
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex justify-end">
                  <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-gradient-to-br from-[#5170ff] to-[#09218b] px-4 py-3 text-sm text-white shadow-lg shadow-[#5170ff]/25">
                    {msg.text}
                  </div>
                </div>
              )
            })}

            {/* Während des Spiels: Spiel fix unten, scrollt mit neuen Nachrichten nach oben sobald es vorbei ist */}
            {gameActive ? (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#5170ff] to-[#09218b] text-white shadow-lg shadow-[#5170ff]/25">
                  <Bot className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div className="rounded-2xl rounded-tl-md bg-white p-3 shadow-sm border border-neutral-100">
                  <p className="text-xs font-semibold text-neutral-500 mb-2 uppercase tracking-wider">
                    Du (X) vs KI (O)
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 w-[140px]">
                    {gameBoard.map((cell, i) => (
                      <button
                        key={i}
                        type="button"
                        disabled={cell !== null}
                        onClick={() => handleCellClick(i)}
                        className="flex h-10 w-10 items-center justify-center rounded-xl bg-neutral-100 text-lg font-bold transition-all disabled:cursor-default hover:enabled:bg-[#5170ff]/10 hover:enabled:ring-2 hover:enabled:ring-[#5170ff]/30 active:enabled:scale-95 disabled:opacity-90"
                      >
                        {cell === 'X' && <span className="text-[#09218b]">×</span>}
                        {cell === 'O' && <span className="text-[#5170ff]">○</span>}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            ) : null}

            {/* Geschenk-Formular: Themen-Frage steht schon als Chat-Nachricht, nur Beruf/Email-Blase */}
            {giftFormStep === 'beruf' && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#5170ff] to-[#09218b] text-white shadow-lg shadow-[#5170ff]/25">
                  <Bot className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-sm border border-neutral-100/80">
                  <p className="text-neutral-700 mb-3">Und wo bist du aktiv?</p>
                  <div className="flex flex-wrap gap-2">
                    {BERUF_OPTIONS.map((opt) => (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          setGiftFormData((d) => ({ ...d, beruf: opt.value }))
                          setMessages((m) => [...m, { id: crypto.randomUUID(), role: 'user', text: opt.label, time: new Date() }])
                          setTyping(true)
                          const delay = 1000 + Math.random() * 1000
                          setTimeout(() => {
                            setGiftFormStep('vorname')
                            setTyping(false)
                          }, delay)
                        }}
                        className="rounded-xl bg-[#5170ff]/10 px-3 py-2 text-xs font-semibold text-[#09218b] hover:bg-[#5170ff]/20 transition-colors"
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {giftFormStep === 'vorname' && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#5170ff] to-[#09218b] text-white shadow-lg shadow-[#5170ff]/25">
                  <Bot className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div className="max-w-[85%] rounded-2xl rounded-tl-md bg-white p-4 shadow-sm border border-neutral-100/80">
                  <p className="text-neutral-700 text-sm mb-3">Vorname und E-Mail – dann schick ich dir dein Geschenk.</p>
                  <form onSubmit={handleGiftFormSubmit} className="space-y-2.5">
                    <input
                      type="text"
                      value={giftFormData.vorname ?? ''}
                      onChange={(e) => setGiftFormData((d) => ({ ...d, vorname: e.target.value }))}
                      placeholder="Vorname"
                      className="w-full rounded-xl border-2 border-neutral-200 bg-neutral-50/80 px-3 py-2.5 text-sm font-medium text-neutral-800 placeholder:text-neutral-400 focus:border-[#5170ff] focus:bg-white focus:ring-2 focus:ring-[#5170ff]/15 outline-none transition"
                    />
                    <input
                      type="email"
                      value={giftFormData.email ?? ''}
                      onChange={(e) => setGiftFormData((d) => ({ ...d, email: e.target.value }))}
                      placeholder="E-Mail"
                      className="w-full rounded-xl border-2 border-neutral-200 bg-neutral-50/80 px-3 py-2.5 text-sm font-medium text-neutral-800 placeholder:text-neutral-400 focus:border-[#5170ff] focus:bg-white focus:ring-2 focus:ring-[#5170ff]/15 outline-none transition"
                    />
                    <button
                      type="submit"
                      className="w-full rounded-xl bg-[#5170ff] py-2.5 text-sm font-semibold text-white hover:bg-[#4160e8] transition-colors"
                    >
                      Absenden
                    </button>
                  </form>
                </div>
              </div>
            )}

            {/* Tic-Tac-Toe-Button im Chat (nicht unter der Eingabe) */}
            {!gameActive && !giftFormStep && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#5170ff] to-[#09218b] text-white shadow-lg shadow-[#5170ff]/25">
                  <Bot className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addBotMessage('Klar, lass uns Tic-Tac-Toe spielen! Wenn du gewinnst, wartet ein Geschenk auf dich.')
                    startGame()
                  }}
                  className="inline-flex items-center gap-3 rounded-2xl rounded-tl-md border border-[#5170ff]/30 bg-white pl-4 pr-5 py-2.5 text-[#09218b] shadow-sm transition-colors hover:bg-[#5170ff]/10 hover:border-[#5170ff]/50"
                  aria-label="Tic-Tac-Toe spielen"
                >
                  <span className="flex items-center gap-1.5 text-[#09218b]/90 font-medium">
                    <span className="text-lg leading-none" aria-hidden="true">×</span>
                    <span className="text-sm leading-none" aria-hidden="true">○</span>
                  </span>
                  <span className="text-[0.8125rem] font-semibold">Tic-Tac-Toe spielen</span>
                </button>
              </div>
            )}

            {typing && (
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#5170ff] to-[#09218b] text-white shadow-lg shadow-[#5170ff]/25">
                  <Bot className="h-4 w-4" strokeWidth={1.75} />
                </div>
                <div className="rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-sm border border-neutral-100 flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-2 w-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-2 w-2 rounded-full bg-neutral-400 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Eingabe */}
        <div className="border-t border-neutral-100 bg-white px-4 py-4">
          <div className="flex gap-2.5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={giftFormStep === 'themen' ? 'Wofür könntest du es gebrauchen? …' : giftFormStep === 'vorname' ? 'Formular oben ausfüllen' : gameActive ? 'Oder schreib mir was…' : 'Schreib deine Frage…'}
              className="flex-1 rounded-xl border-2 border-neutral-200 bg-neutral-50/80 px-4 py-3 text-[0.9375rem] font-medium text-neutral-800 placeholder:font-normal placeholder:text-neutral-400 focus:border-[#5170ff] focus:bg-white focus:ring-4 focus:ring-[#5170ff]/15 outline-none transition"
            />
            <button
              type="button"
              onClick={send}
              disabled={!input.trim()}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#5170ff] to-[#09218b] text-white shadow-lg shadow-[#5170ff]/30 hover:shadow-[#5170ff]/40 disabled:opacity-40 disabled:shadow-none transition-all hover:scale-105 active:scale-95"
              aria-label="Nachricht senden"
            >
              <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision"><path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
            </button>
          </div>
        </div>
      </div>

      {/* FAB – höherer z-Index als Chat-Fenster, damit er immer sichtbar und klickbar ist */}
      <button
        type="button"
        onClick={() => {
          setOpen((o) => !o)
          if (!open) setUnreadCount(0)
        }}
        className={`fixed bottom-6 right-6 z-[100] flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[#5170ff] to-[#09218b] text-white shadow-[0_12px_40px_-8px_rgba(81,112,255,0.5),0_0_0_1px_rgba(255,255,255,0.1)_inset] transition-all duration-300 hover:scale-105 hover:shadow-[0_16px_48px_-8px_rgba(81,112,255,0.55)] active:scale-95 md:bottom-8 md:right-8 chat-fab-glow ${
          open ? 'pointer-events-none scale-0 opacity-0' : 'pointer-events-auto scale-100 opacity-100'
        }`}
        aria-label={open ? 'Chat schließen' : 'Chat öffnen'}
        aria-expanded={open}
      >
        {open ? (
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" shapeRendering="geometricPrecision"><path d="M6 18L18 6M6 6l12 12" /></svg>
        ) : (
          <>
            <Bot className="h-7 w-7 text-white" strokeWidth={1.75} />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 text-[0.7rem] font-bold text-white shadow-md ring-2 ring-white">
                {unreadCount}
              </span>
            )}
          </>
        )}
      </button>
    </>
  )
}
