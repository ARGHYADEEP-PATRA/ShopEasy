import React, { useState } from 'react'
import '../CartStyles/Shipping.css'
import PageTitle from '../Components/PageTitle'
import Navbar from '../Components/Navbar'
import Footer from '../Components/Footer'
import CheckoutPath from './CheckoutPath'
import { useDispatch, useSelector } from 'react-redux'
import { Country, State, City } from 'country-state-city'
import { toast } from 'react-toastify'
import { saveShippingInfo } from '../features/cart/cartSlice'
import { useNavigate } from 'react-router-dom'


function Shipping() {
    const { shippingInfo } = useSelector(state => state.cart)
    // console.log(shippingInfo)
    const dispatch = useDispatch()
    const navigate=useNavigate()
    // console.log(shippingInfo)
    const [address, setAddress] = useState(shippingInfo.address||"")
    const [pinCode, setPinCode] = useState(shippingInfo.pinCode||"")
    const [phoneNumber, setPhoneNumber] = useState(shippingInfo.phoneNumber||"")
    const [country, setCountry] = useState(shippingInfo.country||"")
    const [state, setState] = useState(shippingInfo.state||"")
    const [city, setCity] = useState(shippingInfo.city||"")

    // console.log(State.getStatesOfCountry(country))
    // console.log(country)

    const shippingInfoSubmit = (e) => {
        e.preventDefault()
        if(phoneNumber.length!==10)
        {
            toast.error("Invalid Phone No it should be exact 10 digits",{position:"top-center",autoClose:3000})
            return;
        }
        dispatch(saveShippingInfo({
            address,
            pinCode,
            phoneNumber,
            country,
            state,
            city

        }))
        navigate("/order/confirm")


    }


    return (
        <div>
            <PageTitle title="Shipping Info" />
            <Navbar />
            <CheckoutPath activePath={0} />
            <div className="shipping-form-container">
                <h1 className="shipping-form-header">Shipping Details</h1>
                <form className="shipping-form" onSubmit={shippingInfoSubmit}>
                    <div className="shipping-section">
                        <div className="shipping-form-group">
                            <label htmlFor="address">Address</label>
                            <input type="text" id='address' name='address' placeholder='Enter your address' value={address} onChange={(e) => setAddress(e.target.value)} />
                        </div>
                        <div className="shipping-form-group">
                            <label htmlFor="pinCode">Pincode</label>
                            <input type="number" id='pinCode' name='pinCode' placeholder='Enter your Pincode' value={pinCode} onChange={(e) => setPinCode(e.target.value)} />
                        </div>
                        <div className="shipping-form-group">
                            <label htmlFor="phoneNumber">Phone Number</label>
                            <input type="tel" id='phoneNumber' name='phoneNumber' placeholder='Enter your phone number' value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} />
                        </div>
                    </div>

                    <div className="shipping-section">
                        <div className="shipping-form-group">
                            <label htmlFor="country"></label>
                            <select name='country' id='country' value={country} onChange={(e) => 
                            {
                                setCountry(e.target.value)
                                setState("")
                                setCity("")
                                
                            }}>
                                <option value="">Select Option</option>
                                {
                                     Country&&Country.getAllCountries().map((item) =>

                                        <option value={item.isoCode} key={item.name}>{item.name}</option>
                                    )
                                }
                            </select>
                        </div>

                        {country && <div className="shipping-form-group">
                            <label htmlFor="state"></label>
                            <select name='state' id='state' value={state} onChange={(e) => 
                            {
                                setState(e.target.value)
                                setCity("")
                            }
                            }>
                                <option value="">Select State</option>
                                {
                                    State.getStatesOfCountry(country).map((item) =>

                                        <option value={item.isoCode} key={item.name}>{item.name}</option>
                                    )
                                }

                            </select>
                        </div>}

                        {state&&<div className="shipping-form-group">
                            <label htmlFor="city"></label>
                            <select name='city' id='city' value={city} onChange={(e) => setCity(e.target.value)}>
                                <option value="">Select City</option>
                                {
                                    City && City.getCitiesOfState(country, state).map((item) =>

                                        <option value={item.isoCode} key={item.name}>{item.name}</option>
                                    )
                                }
                            </select>
                        </div>}
                    </div>


                    <button className="shipping-submit-btn"  >Continue</button>
                </form>
            </div>

            <Footer />
        </div>
    )
}

export default Shipping