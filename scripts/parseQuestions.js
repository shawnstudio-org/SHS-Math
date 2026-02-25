#!/usr/bin/env node
/**
 * parseQuestions.js
 * Reads questions_source.txt and writes questions.json
 *
 * Expected format in source file:
 *   N. Question text
 *   A. Option A text
 *   B. Option B text
 *   C. Option C text
 *   D. Option D text
 *   (blank line between questions)
 *
 * Answer Key section at bottom:
 *   N. X   (where X is A/B/C/D)
 */

const fs = require('fs')
const path = require('path')

const srcPath = path.join(__dirname, '..', 'nsw_selective_math_practice_test_1.txt')
const outPath = path.join(__dirname, '..', 'questions.json')

const raw = fs.readFileSync(srcPath, 'utf8')
const lines = raw.split('\n').map(l => l.replace(/^\s+/, '').replace(/\s+$/, ''))

// ── Parse answer key ──────────────────────────────────────
const answerKey = {}
const akStart = lines.findIndex(l => /^answer key/i.test(l))
if (akStart !== -1) {
  for (let i = akStart + 1; i < lines.length; i++) {
    const m = lines[i].match(/^(\d+)\.\s+([A-D])/)
    if (m) answerKey[parseInt(m[1])] = m[2]
  }
}

// ── Parse questions ───────────────────────────────────────
const questions = []
let i = 0
while (i < (akStart === -1 ? lines.length : akStart)) {
  // Look for a question start: "N. text"
  const qMatch = lines[i].match(/^(\d+)\.\s+(.+)/)
  if (!qMatch) { i++; continue }

  const id = parseInt(qMatch[1])
  let questionText = qMatch[2]
  i++

  // Collect multi-line question text until we hit an option
  while (i < lines.length && lines[i] && !/^[A-D]\.\s/.test(lines[i])) {
    questionText += '\n' + lines[i]
    i++
  }

  // Collect options
  const options = {}
  while (i < lines.length) {
    const optMatch = lines[i].match(/^([A-D])\.\s+(.+)/)
    if (!optMatch) break
    options[optMatch[1]] = optMatch[2]
    i++
  }

  if (Object.keys(options).length === 4) {
    questions.push({
      id,
      question: questionText.trim(),
      options,
      correctOption: answerKey[id] || null,
      topic: null,
      difficulty: null,
    })
  }
}

fs.writeFileSync(outPath, JSON.stringify(questions, null, 2))
console.log(`✅ Parsed ${questions.length} questions → questions.json`)
if (Object.keys(answerKey).length === 0) {
  console.warn('⚠️  No answer key found. Set correctOption manually in questions.json.')
}
