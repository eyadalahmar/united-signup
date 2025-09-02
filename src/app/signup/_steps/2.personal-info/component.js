'use client'
import globals from '../steps.module.css'
import styles from './comp.module.css'
import  Form from "next/form";
import { useEffect, useRef, useState } from 'react';
export default function PersonalInformation({setS}){
  const formEl=useRef()
      const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    countryOfResidence:'',
    email: '',
    gender: '',
    citizenship:'',
    dateOfBirth:''
  })
   const [initialFormData] = useState({
    ...formData
  })
    const [formDataError, setFormDataError] = useState({
    firstNameErr: '',
    lastNameErr: '',
    countryOfResidenceErr: '',
    emailErr: '',
    genderErr: '',
    citizenshipErr:'',
    dateOfBirthErr:'',
  })
    const [initialFormDataError] = useState({
    ...formDataError
  })

  const [countriesList,setCountriesList]=useState([''])
  const [clickedCountyIndex,setClickedCountyIndex]=useState('')
  const handleFormChanges = (e) => {
    
      const { name, value } = e.target
     
      if((name==='firstName'||name==='lastName')&&value&&!/^[a-z ,.'-]+$/i.test(value)){
      setFormDataError((prev) => ({
            ...prev,
            [name + "Err"]: 'Please type English alphabet characters only (, - . \' are allowed)',
          }))
        return ;
      }

      setFormData((prev) => ({
        ...prev,
        [name]: value
      })
      )  
        if (formDataError[name + "Err"] !== '')
          setFormDataError((prev) => ({
            ...prev,
            [name + "Err"]: '',
          }))
        }

 const handleNextClick=(e)=>{
   e.preventDefault()

    const errorEl = document.querySelector('#'+styles.errorLine)

    if (errorEl.textContent)
      errorEl.textContent = ''

    if (JSON.stringify(formData) !== JSON.stringify(initialFormData)) {
      const formErrors = {
        firstNameErr: !formData.firstName ? 'First name is required' : '',
        lastNameErr: !formData.lastName ? 'Last name is required' : '',
        countryOfResidenceErr: !formData.countryOfResidence ? 'Country of residence is required' : '',
        emailErr: !formData.email ? 'Email is required' : '',
        genderErr: !formData.gender ? 'Select your gender' : '',
        citizenshipErr:!formData.citizenship?'Your citizenship is required':'',
        dateOfBirthErr:!formData.dateOfBirth?'Date of birth is required':'',
      }
      
      if (JSON.stringify(formErrors) === JSON.stringify(initialFormDataError)) {
       
       if(! /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        formErrors.emailErr="Please enter a valid email"
        if(countriesList.length>1){
         const cNames=countriesList.map(a=>a[0])
         const cCodes=countriesList.map(a=>a[1])
          if(!cNames.includes(formData.countryOfResidence))
            formErrors.countryOfResidenceErr='Please select country name from the list'
          if(!cCodes.includes(formData.citizenship))
            formErrors.citizenshipErr='Please select citizenship from the list'
         
       }
setFormDataError(formErrors)
       
      if (JSON.stringify(formErrors) === JSON.stringify(initialFormDataError)) {
        const keys=Object.keys(formData)
       const values=Object.values(formData)
       keys.forEach((a,b)=>{localStorage.setItem(a,values[b])})
        setS(3)
      }}
      else {
setFormDataError(formErrors)
        window.scrollTo({
          top: formEl.current?.getBoundingClientRect().top + document.documentElement.scrollTop - 400 | 800,
          left: 0,
          behavior: "smooth"
          ,
        })

      }
    }
    else {
        errorEl.textContent = "Please fill in your information above"
        setFormDataError(initialFormDataError)
    }
}
  useEffect(()=>{
    import ("./datalist-css.js");
    (async ()=>{
        await fetch('https://restcountries.com/v3/all?fields=name,cca2').then(res=>res.json()).then(data=>{
            setCountriesList(data.map(a=>[a.name.common,a.cca2]).sort((a, b) =>a[0].localeCompare(b[0])))
      
          }).catch(()=>{setCountriesList(['error'])})
    } )()
if(localStorage.getItem('firstName'))setFormData((prev)=>({...prev,
      firstName:localStorage.getItem('firstName')|| '',
    lastName: localStorage.getItem('lastName')|| '',
    countryOfResidence:localStorage.getItem('countryOfResidence')||'',
    email:localStorage.getItem('email')|| '',
    gender: localStorage.getItem('gender')|| '',
    citizenship:localStorage.getItem('citizenship')||'',
    dateOfBirth:localStorage.getItem('dateOfBirth')||''
}))
     if(localStorage.getItem('telCountry')&&!formData.countryOfResidence)
       setFormData((prev)=>({...prev,countryOfResidence:localStorage.getItem('telCountry').split('|')[0],citizenship:localStorage.getItem('telCountry').split('|')[1]}))
     
  },[])

 useEffect(()=>{
  if(countriesList[clickedCountyIndex])
setFormData((prev)=>({...prev, citizenship:countriesList[clickedCountyIndex][1]||''}))
 },[formData.countryOfResidence])
return (   <>

    <Form ref={formEl} className={globals.form}>
            <fieldset className={`${globals.fieldset}`}>

                <legend className={globals.legend}>Personal information</legend>
                <p className={globals.headingText}>Great! Tell us more about you. <em>(all fields are required)</em></p>
                <div className={styles.name}>
     <section>
              <label className={globals.label} htmlFor="firstName">First name:</label>
              <input
                id="firstName"
                name="firstName"
                autoComplete="given-name"
                type="text"
                placeholder="e.g. John"
                value={formData.firstName}
                className={formDataError.firstNameErr ? globals.inputError : null}
                onChange={handleFormChanges} />
              <div className={globals.error}>{formDataError.firstNameErr}</div>
            </section>
            <section>

              <label className={globals.label} htmlFor="lastName">Last name:</label>
              <input
                id="lastName"
                name="lastName"
                autoComplete="family-name"
                type="text"
                placeholder="e.g. Ludosky"
                value={formData.lastName}
                className={formDataError.lastNameErr ?  globals.inputError : null}
                onChange={handleFormChanges} />
              <div className={globals.error}>{formDataError.lastNameErr}</div>
            </section>
            </div>

                 <section>
              <label className={globals.label} htmlFor="email">Email:</label>
              <input
                name="email"
                id="email"
                type="email"
                value={formData.email}
                placeholder="example@mail.com"
                className={formDataError.emailErr ? globals.inputError : null}
                onChange={handleFormChanges}
              />
              <div className={globals.error}>{formDataError.emailErr}</div>
            </section>
            <section>

              <label className={globals.label}  htmlFor="countryOfResidence">Country of residence:</label>
              <input
                id="countryOfResidence"
                name="countryOfResidence"
                type="text"
                list="countries"
                autoComplete="off"
                placeholder="Select or type to search"
                className={`${styles.countryIn} ${formDataError.countryOfResidenceErr ? globals.inputError : null}`}
                value={formData.countryOfResidence}
                onChange={handleFormChanges}
               
                />
                 <datalist id="countries">
                {countriesList.length!=0 ?
                  countriesList.length>1 ?
                    countriesList.map((a, b) =>
                      <option key={b} value={a[0]}
                        onClick={() => {
                          setClickedCountyIndex(b)
                          setFormData((prev) => ({
                            ...prev,
                            countryOfResidence: a[0]
                          }))
                          if(formDataError.countryOfResidenceErr||formDataError.citizenshipErr){
                            setFormDataError((prev)=>({...prev,countryOfResidenceErr:'',citizenshipErr:''}))
                          }
                        }}
                        className={styles.option}>
                        {a[0]}
                      </option>)
                    : <><option value="N/A" disabled>Couldn't load countries list.</option>
                      <option value="N/A" disabled>Please type it manually</option></>

                  : <option value="loading" disabled>Loading countries list..</option>
                }
              </datalist>
              <div className={globals.error}>{formDataError.countryOfResidenceErr}</div>
            
                </section>
                <section>
              <label className={globals.label} htmlFor="citizenship">Citizenship:</label>
              <input
                name="citizenship"
                id="citizenship"
                type="text"
                value={formData.citizenship}
                list='countries-citizenship'
                placeholder="Select or type to search"
                className={`${styles.countryIn} ${formDataError.citizenshipErr ? globals.inputError : ''}`}
                onChange={handleFormChanges}
               
              />
               <datalist id="countries-citizenship">
                {countriesList.length!=0 ?
                  countriesList.length>1 ?
                    countriesList.map((a, b) =>
                      <option key={b} value={a[1]}
                        onClick={() => {
                          setFormData((prev) => ({
                            ...prev,
                            citizenship: a[1]
                          }))
                        if(formDataError.citizenshipErr)
                            setFormDataError((prev)=>({...prev,citizenshipErr:''}))

                        }}
                        className={styles.option}>
                        {`${a[0]} (${a[1]})`}
                      </option>)
                    : <><option value="N/A" disabled>Couldn't load the list.</option>
                      <option value="N/A" disabled>Leave this input empty or type 'XX'</option></>

                  : <option value="loading" disabled>Loading the list..</option>
                }
              </datalist>
              <div className={globals.error}>{formDataError.citizenshipErr}</div>
            </section>
                  <section>
              <label className={globals.label} htmlFor="dateOfBirth">Date of birth:</label>
              <input
                name="dateOfBirth"
                id="dateOfBirth"
                type="date"
                // placeholder="dd-mm-yyyy"
                // data-date-format="DD MMMM YYYY"
                value={formData.dateOfBirth}
                className={formDataError.dateOfBirthErr ? globals.inputError : null}
                onChange={handleFormChanges}
              />
              <div className={globals.error}>{formDataError.dateOfBirthErr}</div>
            </section>

            <section className={styles.genderSection}>
              <label className={globals.label}>Gender:</label>
              <div className={styles.genderBox}
                style={formDataError.genderErr ? { borderColor: '#e53935' } : {}}
              >

                <label className="gender-label" htmlFor="male">
                  <input
                  id='male'
                    name="gender"
                    type="radio"
                    value="Male"
                    checked={formData.gender === "Male"}
                    onChange={handleFormChanges}
                  />
                  Male
                </label>
                <label className="gender-label" htmlFor="female">
                  <input
                  id="female"
                    name="gender"
                    type="radio"
                    value="Female"
                    checked={formData.gender === "Female"}
                    onChange={handleFormChanges}
                  />
                  Female
                </label>
              </div>
              <div className={globals.error}>{formDataError.genderErr}</div>
            </section>
            </fieldset>
            <span id={styles.errorLine}></span>
            <div className={globals.nav}>
            <button className={globals.prevButton} onClick={()=>{setS(1)}}>{'<'} Prev</button>          
            <button className={globals.nextButton} onClick={handleNextClick}>Next {'>'}</button>
            </div>
        </Form>
       
</>
        )
}