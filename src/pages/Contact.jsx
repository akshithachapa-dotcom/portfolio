import React from 'react'
import { useState } from 'react';
import { send } from '@emailjs/browser';
import '../styles/Contact.css'

function Contact() {
            const [ formData, setFormData] = useState({
            name: '',
            email: '',
            message: ''
        });
        const service_id="service_kzbxzmr";
        const public_key="GKy7kEADKfF_smxyY";
        const template_id="template_wx1q3dq";
    function handleSubmit(e){
        e.preventDefault();
         send(service_id, template_id, formData, public_key).then((result)=>{
            console.log(result.text);
            alert("Message sent successfully");
            setFormData({
                name: '',
                email: '',
                message: ''
            })},(Error)=>{
                console.log(Error.text);
                alert("An error occurred, please try again");
            }
        )
        }
    function handleInputChange(e){
        const { id, value } = e.target;
        setFormData((prevData) => ({
            ...prevData,
            [id]: value
        }));
    }
  return (
    <div className="wrap">
        <div className="contact-wrapper">
            <h2 className="contact-title">Contact Me</h2>
            <div className="contact-section">
                <div className='contact-map'>
                    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d152299.9247546097!2d83.36268436155444!3d18.167401354684166!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a3bf04f0802caab%3A0xe86729326a5c9c6b!2sNellimarla%2C%20Andhra%20Pradesh!5e1!3m2!1sen!2sin!4v1782056234721!5m2!1sen!2sin"style={{ border: 0 }} width="600" height="450"   loading="lazy"></iframe>
                </div>
                <div className='contact-form'>
                    <form onSubmit={handleSubmit}>
                        <label htmlFor="name" className="contact-form label"> Your Name</label>
                        <input type="text" id="name" value={formData.name} onChange={handleInputChange} placeholder='Name'required className="contact-form input"/>
                        <label htmlFor="email" className="contact-form label">Your Email</label>
                        <input type="email" id="email" value={formData.email} onChange={handleInputChange} placeholder='Email' required className="contact-form input"/>
                        <label htmlFor="message" className="contact-form label">Your Message</label>
                        <textarea id="message" value={formData.message} onChange={handleInputChange} placeholder='Message' required className="contact-form textarea"></textarea>
                        <button type='submit'>Send</button>
                    </form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Contact
