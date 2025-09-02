'use client'
import globals from '../steps.module.css'
import styles from '../1.phone-number/comp.module.css'
import  Form from "next/form";
import "intl-tel-input/build/css/intlTelInput.css"

import { useEffect ,useRef,useState } from 'react';
export default function PhoneNumber({setS}){
  const [IntlTelInput, setIntlTelInput] = useState();
  const [phone, setPhone] = useState('')
  const [phoneErr,setPhoneErr] = useState('')
  const [telCountry,setTelCountry]=useState('')
  const phInputEl=useRef(null)

 const handleNextClick=(e)=>{
    e.preventDefault()
    let a;
   setPhoneErr(a=!phone ? 'Phone number is required' : phInputEl.current ? phInputEl.current.getInstance().isValidNumber() ? '' : 'Please Enter a valid number' : '')
if(!a){localStorage.setItem('phoneNumber',phInputEl.current ? phInputEl.current.getInstance().getNumber() :phone) 
    const {name,iso2}= phInputEl.current.getInstance().getSelectedCountryData()
localStorage.setItem('telCountry',`${name}|${iso2.toUpperCase()}`)
    setS(2)
console.log(phInputEl.current.getInstance().isValidNumber())
}
}
useEffect(()=>{
    (async ()=>{
        
        if(!IntlTelInput)
          await  import("intl-tel-input/reactWithUtils").then((module) => {
          setIntlTelInput(() => module.default);
    });
    if(localStorage.getItem('telCountry')) setTelCountry(localStorage.getItem('telCountry').slice(-2))
    if(localStorage.getItem('phoneNumber')){
        if(phInputEl.current)
            phInputEl.current.getInstance().setNumber(localStorage.getItem('phoneNumber'))
       else  setPhone(localStorage.getItem('phoneNumber'))
    }
    })()

},[])

useEffect(()=>{
    if(localStorage.getItem('phoneNumber'))    
        phInputEl.current?.getInstance().setNumber(localStorage.getItem('phoneNumber'))

},[phInputEl.current])
    return (
        <Form className={globals.form}>
            <fieldset className={`${globals.fieldset}`}>
                <legend className={globals.legend}>Personal information</legend>
                <p className={globals.headingText}>Let's start by stealing your phone number</p>

                <section className={styles.section}>
                    <label className={globals.label} htmlFor="phone">Phone number:</label>
        {IntlTelInput ? <IntlTelInput
                ref={phInputEl}
                value= {phone}
                onChangeNumber={setPhone}
                inputProps={
                  { id:'phone',
                    className: `${styles.phoneIn} ${phoneErr ? globals.inputError : ''}`,
                  }
                }
                initOptions={{
                  countrySearch: true,
                  customPlaceholder: selectedCountryPlaceholder => selectedCountryPlaceholder,

                  excludeCountries: ["il"],
                  geoIpLookup: function (callback) {
                    if(!telCountry)fetch("https://ipapi.co/json")
                      .then(function (res) { return res.json(); })
                      .then(function (data) {
                        callback(data.country_code);
                        // setComponentData(prev => ({
                        //   ...prev,
                        //   detectedCountry: data.country_code
                        // }))
                      })
                      .catch(function () { callback(); });
                      else callback()
                  },
                  initialCountry: telCountry?telCountry.toLowerCase():'auto',
                    loadUtils: () => import("intl-tel-input/utils"),
                  placeholderNumberType: "MOBILE",
                  useFullscreenPopup: false,
                }}
                /> :
                <input
                placeholder="Type manually (e.g. +11234567890)"
                name='phoneN'
                id='phone'
                type='tel'
                className={ `${styles.phoneIn} ${phoneErr ? globals.inputError : ''}`}

                  onChange={ e=>{setPhone(e.target.value)} }
                  value={phone}
                />
            }
                 <span id='q' className={globals.error}>{phoneErr}</span>

                </section>
            
            </fieldset>
            <button className={globals.nextButton} onClick={handleNextClick}>Next {'>'}</button>
        </Form>
    )
}