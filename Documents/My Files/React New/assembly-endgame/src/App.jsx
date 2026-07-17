import React from 'react'
import { languages } from './languages'
import { useState, useEffect, useRef } from 'react'
import { getRandomWord, getFarewellText } from './utils'
import Confetti from 'react-confetti'
import clsx from 'clsx';
import './App.css'
import Header from './components/Header'
import Message from './components/Message'

export default function () {
  const alphabet = "qwertyuiopasdfghjklzxcvbnm"
  const newButton = useRef(null)



  //states
  const [currentWord, setCurrentWord] = useState(() => getRandomWord())
  const [guessedLetters, setGuessedLetters] = useState([])

  console.log(guessedLetters)

  //derived states

  const gameWon = currentWord.split("").every(letter =>
    guessedLetters.includes(letter)
  )

  const wrongGuessCount = guessedLetters.filter(letter =>
    !currentWord.includes(letter)
  )
  const gameLost = wrongGuessCount.length >= languages.length - 1

  const gameOver = gameLost || gameWon

  const messageClasses = clsx("message", { lostMessage: gameLost, winMessage: gameWon, playingMessage: !gameOver && wrongGuessCount.length > 0 })


  useEffect(() => {

    gameWon && newButton.current.focus()
    gameWon && newButton.current.scrollIntoView({
      behavior: "smooth"
    })

  }, [gameWon])

  // Rendering Elements
  const languagesElements = languages.map((language, index) => {
    const isDead = wrongGuessCount.length >= index + 1
    console.log("Wrong", wrongGuessCount.length, "Index", index)
    const languageClasses = clsx("language-element", { lost: isDead })
    return <div className={languageClasses} style={{ backgroundColor: language.backgroundColor, color: language.color }}>{language.name}</div>

  })
  const wordElement = currentWord.split("").map(letter => {
    const wordClasses = clsx("letter")
    const wrongLetters = gameLost && !guessedLetters.includes(letter)
    const wordStyle = {
      color: wrongLetters && "red"
    }



    return <div className={wordClasses} ><h2 style={wordStyle}>{guessedLetters.includes(letter) || wrongLetters ? letter.toUpperCase() : ""}</h2></div>

  })
  const keyboardElements = alphabet.split("").map(key => {
    const isGuessed = guessedLetters.includes(key)
    const isCorrect = isGuessed && currentWord.includes(key)
    const isWrong = isGuessed && !currentWord.includes(key)

    const buttonClass = clsx("key", { wrong: isWrong, correct: isCorrect })
    return <button aria-label={key} value={key} onClick={() => addGuessedLetter(key)} className={buttonClass} disabled={isGuessed || gameOver} >{key.toUpperCase()}</button>

  })

  //functions

  function addGuessedLetter(letter) {
    setGuessedLetters([...guessedLetters, letter])
  }

  function startNewGame() {
    setCurrentWord(getRandomWord())
    setGuessedLetters([])
  }

  const farewellMessage = () => {

    const message = wrongGuessCount.length > 0 && getFarewellText(languages[wrongGuessCount.length - 1].name)
    if (!gameOver && wrongGuessCount.length > 0) {
      return <h6>{message}</h6>
    }
    else if (gameLost) {
      return <>
        <h6>Game Over!</h6>
        <p>You lose! Better start learning Assembly 😭</p>
      </>
    }
    else if (gameWon) {
      return <>
        <h6>You Won!</h6>
        <p>Thank you for saving us from assembly</p>
      </>
    }
  }


  return (
    <>
      <div className="wrapper">
        <div className="container">
          {gameWon && <Confetti
          />}
          <div className="row row-wrapper">
            <Header />
            <Message farewellMessage={farewellMessage} msgClass={messageClasses} />
            <section className="languages">
              <div className="languageWrap">
                {languagesElements}
              </div>
            </section>
            <section className="word-display">
              <div className="word-display-wrap">
                {wordElement}
              </div>
            </section>
            <section className="keyboard">
              <div className="keyboard-wrap">
                {keyboardElements}
              </div>
            </section>
            <section className="gameControl">
              {gameOver && <button onClick={startNewGame} ref={newButton}>Start New Game</button>}
            </section>
          </div>
        </div>
      </div>
    </>
  )
}