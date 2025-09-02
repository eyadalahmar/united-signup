'use client'
import globals from '../steps.module.css'
import styles from '../4.send-data/comp.module.css'
import  Form from "next/form";
import "intl-tel-input/build/css/intlTelInput.css"
import { countryToAlpha2 } from 'country-to-iso';
import axios from 'axios';
import { useEffect ,useRef,useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
export default function SendData({setS,setDS,dS}){

  const [data,setData]=useState(null)
   const [isClient, setIsClient] = useState(false)
const [passwordVisible,setPasswordVisible]=useState(false)
  const [serverSideError, setServerSideError] = useState('')
const linkEl=useRef(null)
 const handleFinishClick=(e)=>{
    e.preventDefault()
    linkEl.current.click()

}

const handleSubmitClick=async(e)=>{
e.preventDefault()
if (!dS){
      
    if (serverSideError)
      setServerSideError('')
try {
       e.target.innerText='Sending...'


         e.target.setAttribute('disabled','true')
        // const res = await axios.post('/api/PostAPI', data);

    //   const dataa = await res.json();
    //   console.log(dataa);
         setDS(true)
    } catch (err) {
          setServerSideError((err.message + (err.response.data.error!==err.message? ' || ' + err.response.data.message:'')) || 'A server error occurred');
     
    }  finally{
          e.target.innerText='Submit'
         
        if(!dS)
         e.target.removeAttribute('disabled')
        else{
            e.target.style.display='none'
        }
        }
}}

useEffect(()=>{
setData({
    "firstName": localStorage.getItem('firstName'),
    "lastName": localStorage.getItem('lastName'),
    "email": localStorage.getItem('email'),
    "phoneNumber": localStorage.getItem('phoneNumber'),
    "password": localStorage.getItem('password'),
    "confirmPassword": localStorage.getItem('confirmPassword'),
    "dateOfBirth": localStorage.getItem('dateOfBirth'),
    "citizenship": localStorage.getItem('citizenship'),
    "countryOfResidence": countryToAlpha2(localStorage?.getItem('countryOfResidence')),
    "gender": localStorage.getItem('gender'),
    "lang":"en"
})
   setIsClient(true)
},[])

    return (
        <Form className={globals.form}>
            <fieldset className={`${globals.fieldset}`}>
                <legend className={globals.legend}>Sending Data</legend>
                <p className={globals.headingText}>All done! Click "Submit" to confirm your entries.</p>

            
                <section className={styles.section}>
               <details>
                <summary>Double-check my data</summary>
                <ul className={styles.dataCheck}>
                    <li><span className={styles.listTitle}>Phone Number:</span> {data?.phoneNumber}</li>
                    <li><span className={styles.listTitle}>Name:</span> {data?.firstName} {data?.lastName}</li>
                    <li><span className={styles.listTitle}>Email:</span> {data?.email}</li>
                    <li><span className={styles.listTitle}>Country of Residence:</span> {isClient ?localStorage.getItem('countryOfResidence'):data?.countryOfResidence}</li>
                    <li><span className={styles.listTitle}>Citizenship:</span> {data?.citizenship}</li>
                    <li><span className={styles.listTitle}>Date of Birth</span>: {data?.dateOfBirth}</li>
                    <li><span className={styles.listTitle}>Gender:</span> {data?.gender}</li>
                    <li><span className={styles.listTitle}>Password:</span> <span className={styles.password}>{passwordVisible?data?.password:'*'.repeat(data?.password.length)} </span><button className={styles.passwordVisibilityButton} onClick={(e)=>{e.preventDefault(); setPasswordVisible(prev=>!prev)}}><Image height={12} width={12} src={passwordVisible?'/eye-regular-full.svg':'/eye-slash-regular-full.svg'} alt="Click to show/hide password" /></button></li>
                </ul>
               </details>
               
                    <button className={styles.submitButton} onClick={handleSubmitClick}>Submit</button>
               



{!dS?serverSideError?
<div className={styles.sendError}>
          <h2 >Server Error:</h2>
          <p>[ {serverSideError} ]</p>
          If the problem is not from your side, please wait for a while,
          or report the problem to us! <br />
  <a href={`mailto:info@unitededucation.com.tr?subject=SERVER%20ERROR%20REPORT&body=Hello%2C%0AI%20got%20this%20error%20from%20the%20server%20while%20attempting%20to%20submit%20my%20information%20at%20unitededucation.com%2Fen%2Fpreregister%20%3A%0A%0A${encodeURI(serverSideError)}`}>
            info@unitededucation.com.tr
          </a>
        </div>
:null:
        <div className={styles.sendSuccess}>
          <h2>Information sent!</h2>
          Your account has been created successfully; You may go to log in page.</div>
  
        }

                </section>
            
            </fieldset>
            
            <div className={globals.nav}>
            <button className={globals.prevButton} disabled={dS} onClick={()=>{setS(3)}}>{'<'} Prev</button>  
            <button className={globals.nextButton} disabled={!dS} onClick={handleFinishClick}>Finish</button>
            </div>
            <Link ref={linkEl}href='/' style={{display:'none'}} />
        </Form>
    )
}