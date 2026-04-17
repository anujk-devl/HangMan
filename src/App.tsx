import { useCallback, useEffect, useState } from "react"
import words from "./wordList.json"
import { Keyboard } from "./Keyboard"
import { HangmanDrawing } from "./HangmanDrawing"
import { HangmanWord } from "./HangmanWord"


function getWord(){
  return words[Math.floor(Math.random() * words.length)]
}


function App() {
  
  const [wordToGuess, setWordToGuess] = useState((getWord) => {
    return words[Math.floor(Math.random() * words.length)]
  })

  const [guessedLetters, setGuessedLetters] = useState<string[]>([])

  const incorrectLetter = guessedLetters.filter(letter => !wordToGuess.includes(letter))

  const isLosser = incorrectLetter.length >= 6
  const isWinner = wordToGuess.split("").every(letter => 
    guessedLetters.includes(letter))


  
  const addGuessedLetter =  useCallback((letter: string) =>{
    if(guessedLetters.includes(letter) || isWinner || isLosser) return

    setGuessedLetters(currentLetters =>[...currentLetters, letter])
  }, [guessedLetters, isWinner, isLosser])
  useEffect(() => {
    const handler = (e: KeyboardEvent) =>{
      const key = e.key
      if(!key.match(/^[a-z]$/)) return

      e.preventDefault()
      addGuessedLetter(key)

    }
    document.addEventListener("keypress", handler)

    return () =>{
      document.removeEventListener("keypress", handler)
    } 

  }, [guessedLetters])

  useEffect(() => {
    const handler = (e: KeyboardEvent) =>{
      const key = e.key
      if(key !== "Enter") return

    e.preventDefault()
    setGuessedLetters([])
    setWordToGuess(getWord())

    }
    document.addEventListener("keypress", handler)

    return () =>{
      document.removeEventListener("keypress", handler)
    } 

  }, [])

  
  return ( 
  <div style={{
      maxWidth: "800px",
      display: "flex",
      flexDirection: "column",
      gap: "2rem",
      margin: "0 auto",
      alignItems: "center"
    }}>
      <div style={{
        fontSize: "2rem",
        textAlign: "center"
      }}>
        {isWinner && "Winner 🏅! - Refresh to try again"}
        {isLosser && "Nice Try🥺 - Refresh to try again"}
      </div>
      <HangmanDrawing numberOfGuesses={incorrectLetter.length} />
      <HangmanWord reveal={isLosser} guessedLetters={guessedLetters} wordToGuess={wordToGuess} />
      <div style={{alignSelf: "stretch"}}>
        <Keyboard
        disabled={isWinner || isLosser}
        activeLetters={guessedLetters.filter(letter =>
          wordToGuess.includes(letter)
        )}
        inactiveLetters={incorrectLetter}
        addGuessedLetter={addGuessedLetter}
        />
        </div>
      
    </div>
  )
  
}

export default App
