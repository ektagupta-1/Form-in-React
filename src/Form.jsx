import { useState } from 'react';
import './App.css'

const Form = () =>{
    const [Fname, setFName] = useState('');
    const [Lname, setLName] = useState('');
    const [mail, setMail] = useState('');
    const [phone, setPhone] = useState('');
    const [city, setCity] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = (e) =>{
        e.preventDefault();
        console.log(Fname, Lname, mail, phone, city, message);
    }

    const handleReset = (e) =>{
        e.preventDefault();
        setFName('');
        setLName('');
        setMail('');
        setPhone('');
        setCity('');
        setMessage('');
    }

    return(
        <div className='formWrap'>
            <h1>React Form</h1>
            <form>
                <div className="field">
                    <label>First Name</label>
                    <input name='Fname' value={Fname} onChange={(e)=>setFName(e.target.value)} type="text" placeholder="Enter First Name"/>
                </div>
                <div className="field">
                    <label>Last Name</label>
                    <input name='Lname' value={Lname} onChange={(e)=>setLName(e.target.value)} type="mail" placeholder="Enter Last Name"/>
                </div>
                <div className="field">
                    <label>Enter Email</label>
                    <input name='mail' value={mail} onChange={(e)=>setMail(e.target.value)} type="text" placeholder="Enter Email"/>
                </div>
                <div className="field">
                    <label>Contact</label>
                    <input name="phone" value={phone} onChange={(e)=>setPhone(e.target.value)} type="text" placeholder="Enter Phone Number"/>
                </div>
                <div className="field">
                    <label>Select City</label>
                    <select name='city' value={city} onChange={(e)=>setCity(e.target.value)}>
                        <option>Select City</option>
                        <option value="Delhi">Delhi</option>
                        <option value="Goa">Goa</option>
                        <option value="Lucknow">Lucknow</option>
                        <option value="Kanpur">Kanpur</option>
                    </select>
                </div>
                <div className="field">
                    <label>Message</label>
                    <textarea placeholder="Message" name='message' value={messages} onChange={(e)=>setMessage(e.target.value)}></textarea>
                </div>
                <div className="Btns">
                    <button onClick={handleReset}>Reset</button>
                    <button onClick={handleSubmit}>Submit</button>
                </div>
            </form>
        </div>
    )
}

export default Form;