'use client'
import globals from '../steps.module.css'
import styles from './comp.module.css'
import Form from "next/form";
import "intl-tel-input/build/css/intlTelInput.css"
import aa from '../../../../../public/circle-question-regular-full.svg'
import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
export default function SetPassword({ setS }) {

  const [passwordInfo, setPasswordInfo] = useState({
    value: '',
    error: '',
    visible: false
  })
  const [confirmPasswordInfo, setConfirmPasswordInfo] = useState({
    value: '',
    note: '',
    visible: false,
    length: 0,
    className:null,
  })

  const [passwordCheck, setPasswordCheck] = useState({
    olcc: false,
    oucc: false,
    on: false,
    osc: false,
    tloepc: false,
  })
  const allCorrect = Object.values(passwordCheck).every(a => a == true)
  
  const strictMode = useRef(false)


  const handleNextClick = (e) => {
    e.preventDefault()
    if(confirmPasswordInfo.className==styles.matches||(passwordInfo.value==confirmPasswordInfo.value&&passwordInfo.value.length>=8)){
localStorage.setItem('password',passwordInfo.value)
localStorage.setItem('confirmPassword',confirmPasswordInfo.value)
setS(4)
    }
    else
      if(allCorrect)setConfirmPasswordInfo(prev=>({...prev,note:'Please confirm your password by matching it'}))
else setPasswordInfo(prev=>({...prev,error:'Please set a fine password and confirm it'}))

    
  }

  useEffect(() => {

if(localStorage.getItem('password'))
  setPasswordInfo(prev=>({...prev,value:localStorage.getItem('password')}))
if(localStorage.getItem('confirmPassword'))
  setConfirmPasswordInfo(prev=>({...prev,value:localStorage.getItem('confirmPassword')}))
  }, [])

  useEffect(()=>{
if (confirmPasswordInfo.note==='Matches perfectly!')setConfirmPasswordInfo(prev=>({...prev,className:styles.matches}))
  else if(confirmPasswordInfo.note==='The confirmation doesn\'t match the password'||confirmPasswordInfo.note==='Please confirm your password by matching it')setConfirmPasswordInfo(prev=>({...prev,className:styles.doesntMatches}))
 else setConfirmPasswordInfo(prev=>({...prev,className:null}))
  },[confirmPasswordInfo.note])
  return (
    <Form className={globals.form}>
      <fieldset className={`${globals.fieldset}`}>
        <legend className={globals.legend}>Set Account's Password</legend>
        <p className={globals.headingText}>Choose a strong password for more security!</p>

        <section className={styles.section}>
          <label className={globals.label} htmlFor="password">New password:</label>
          <div className={`${styles.passWrapper} ${passwordInfo.error ? globals.inputError : null}`}>

            <input
              placeholder="********"
              id='password'
              type={passwordInfo.visible ? 'text' : 'password'}
              // className={ `${styles.phoneIn} `}
              onChange={e => {
                const v = e.target.value
                setPasswordInfo(prev => ({ ...prev, value: v }))
                setPasswordCheck({
                  olcc: /[a-z]/.test(v),
                  oucc: /[A-Z]/.test(v),
                  on: /[0-9]/.test(v),
                  osc: /[\!\@\#\$\%\^\&\*\(\)\-\_\=\+\{\}\;\:\'\"\/\\]/.test(v),
                  tloepc: v.length >= 8
                }

              )
              
              if (passwordInfo.error) setPasswordInfo((prev) => ({ ...prev, error: '' }))
                
                if (confirmPasswordInfo.note) setConfirmPasswordInfo(prev=>({...prev,note:''}))
              }}
              value={passwordInfo.value}
              onBlur={() => {
                if (allCorrect) setConfirmPasswordInfo(prev => ({ ...prev, length: passwordInfo.value.length }))
                else setConfirmPasswordInfo(prev => ({ ...prev, length: 0 }))
              }}
            />

            <button onClick={(e) => { e.preventDefault(); setPasswordInfo((prev) => ({ ...prev, visible: !prev.visible })) }} className={styles.passwordVisibilityButton}>
              <Image className={styles.passwordVisibilityIcon} alt="click to show/hide password" width={20} height={20} src={passwordInfo.visible ? 'eye-regular-full.svg' : '/eye-slash-regular-full.svg'} />
            </button>

          </div>

          <div className={globals.error}>{passwordInfo.error}</div>

        </section>
        <section className={styles.section}>
          <label className={globals.label} htmlFor="confirmPassword">Confirm password:</label>
          <div className={`${styles.passWrapper} ${confirmPasswordInfo.className}`}>

            <input
              onFocus={() => { if (passwordInfo.value && !allCorrect) { setPasswordInfo(prev => ({ ...prev, error: "Please follow the guideline below before confirming" })); strictMode.current = true } }}
              placeholder={"*".repeat(confirmPasswordInfo.length)}
              id='confirmPassword'
              type={confirmPasswordInfo.visible ? 'text' : 'password'}
              onChange={e => {
                const v = e.target.value
                if (allCorrect) setConfirmPasswordInfo(prev => ({ ...prev, value: v, note: v.length > 2 ? v === passwordInfo.value ? 'Matches perfectly!' : v.length >= passwordInfo.value.length ? 'The confirmation doesn\'t match the password' : passwordInfo.value.startsWith(v) ? 'Keep going..' : 'It doesn\'t seem to match' : '' }))
                else if (passwordInfo.value == '') setPasswordInfo((prev) => ({ ...prev, error: 'Please set a password first' }))


              }}
              onPaste={(e) => { e.preventDefault() }}
              value={confirmPasswordInfo.value}
            />
            <button onClick={(e) => { e.preventDefault(); setConfirmPasswordInfo((prev) => ({ ...prev, visible: !prev.visible })) }} className={styles.passwordVisibilityButton}>
              <Image className={styles.passwordVisibilityIcon} alt="click to show/hide password" width={20} height={20} src={confirmPasswordInfo.visible ? 'eye-regular-full.svg' : '/eye-slash-regular-full.svg'} />
            </button>

          </div>

          <div className={`${styles.confirmPasswordNote} ${confirmPasswordInfo.className}`}>{confirmPasswordInfo.note}</div>

        </section>
      </fieldset>
      <article className={styles.passArticle}>
        <h2> The password must have at least:</h2>
        <ul className={styles.passList}>
          <li className={passwordCheck.olcc ? styles.check : strictMode.current ? styles.invalid : null}>One lowercase character</li>
          <li className={passwordCheck.oucc ? styles.check : strictMode.current ? styles.invalid : null}>One uppercase character</li>
          <li className={passwordCheck.on ? styles.check : strictMode.current ? styles.invalid : null}>One Number {'('}digit{')'}</li>
          <li className={passwordCheck.osc ? styles.check : strictMode.current ? styles.invalid : null}>One special character <img className={styles.scHelp} src='/circle-question-regular-full.svg' /><div className={styles.sc}>Characters are:<br />{`! @ # $ % ^ & * ( ) - _ = + { } ; : ' " / \\ `} </div></li>
          <li className={passwordCheck.tloepc ? styles.check : strictMode.current ? styles.invalid : null}>Total length of 8+ characters</li>
        </ul>
      </article>
      <div className={globals.nav}>

        <button className={globals.prevButton} onClick={() => { setS(2) }}>{'<'} Prev</button>
        <button className={globals.nextButton} onClick={handleNextClick}>Next {'>'}</button>
      </div>
    </Form>
  )
}