async function getResult(musicTaste) {

  // Ye dikhao jab AI soch raha ho
  document.getElementById('result').innerText = 
  "Finding your tribe... 🧬"

  // Gemini ko bhejo
  const response = await fetch(
    // YE NAYA — FLASH MODEL — 3x FASTER
'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=AIzaSyA9XanQHS3pgYAdqngGoZC08axZac1Y6Xs',
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: `You are Trendora's Style DNA AI. 
            A user likes ${musicTaste} music.
            Based on this, tell them which tribe 
            they belong to from these options:
            VOID COLLECTIVE, SOLAR REBELS, 
            EARTH NOMADS, NEON CIRCUIT.
            Give a 2 line answer only. 
            Make it sound cool and rebellious.`
          }]
        }]
      })
    }
  )

  const data = await response.json()
  const answer = data.candidates[0].content.parts[0].text

  document.getElementById('result').innerText = answer
}