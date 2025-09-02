'use client';

import { useState } from 'react';
import styles from './signup.module.css'
import Image from 'next/image'
import PhoneNumber from './_steps/1.phone-number/component';
import PersonalInformation from './_steps/2.personal-info/component';
import SetPassword from './_steps/3.set-password/component';
import SendData from './_steps/4.send-data/component';

export default function SignUp() {
  const [step, setStep] = useState(1);
  const [dataSent,setDataSent]=useState(false)

  return (
    <main className={styles.formArea}>
        <div className={styles.formWrapper}>
<aside className={styles.sideBar}>
<Image alt={"UE logo"} width={195} height={60} src='https://unitededucation.com/_next/image?url=%2F_next%2Fstatic%2Fmedia%2Fuitedwhitelogo.04707913.png&w=256&q=60'></Image>
<article className={styles.headerText}>
    <h2>Sign up today!</h2>
    <p>Unlock your potential now. Sign up now and start your journey to something amazing.</p>
    </article>
<div className={styles.signUpProg}>

    <h3>Your Progress</h3>
    <ul className={styles.progBar}>
    <li className={step==1?styles.current:styles.completed}>1</li>
     <li className={styles.segment} style={step>=2?{borderColor:"#2cbf22"}:null} ></li>

    <li className={step==2?styles.current:step<2?styles.notYet:styles.completed}>2</li>
     <li className={styles.segment} style={step>=3?{borderColor:"#2cbf22"}:null}></li>
        

    <li className={step==3?styles.current:step<3?styles.notYet:styles.completed}>3</li>
     <li className={styles.segment} style={step>=4?{borderColor:"#2cbf22"}:null}></li>
    
    <li className={step==4&&!dataSent?styles.current:step<4?styles.notYet:styles.completed}>4</li>
    </ul>
</div>

</aside> 
     {step === 1 && <PhoneNumber setS={setStep} />}
      {step === 2 && <PersonalInformation setS={setStep} />}
      {step === 3 && <SetPassword setS={setStep}  />} 
      {step === 4&& <SendData setS={setStep} setDS={setDataSent} dS={dataSent}/>} 
        </div>
        

      </main>
  );
}
